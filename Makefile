.PHONY: dependencies
dependencies: front/node_modules back/vendor

.PHONY: app-dev
app-dev: up dependencies
	docker-compose up -d
	$(MAKE) dependencies

.PHONY: down
down:
	docker-compose down -v --remove-orphan

### Front

.PHONY: fix-cs-front
fix-cs-front: front/node_modules
	docker-compose run --rm node yarn eslint --ext=jsx,ts,tsx src --fix

front/yarn.lock: front/package.json
	docker-compose run --rm node yarn install

front/node_modules: front/yarn.lock
	docker-compose run --rm node yarn install --frozen-lockfile
	docker-compose run --rm node yarn check --integrity

.PHONY: lint-front
lint-front: front/node_modules
	docker-compose run --rm node yarn eslint --ext=jsx,ts,tsx src

.PHONY: unit-front
unit-front: front/node_modules
	docker-compose run -e CI=true --rm node yarn react-scripts test

### Back

.PHONY: fix-cs-back
fix-cs-back: back/vendor
	docker-compose run --rm fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php

back/composer.lock: back/composer.json
	docker-compose run --rm fpm /usr/local/bin/composer update

back/vendor: back/composer.lock
	docker-compose run --rm fpm /usr/local/bin/composer install

.PHONY: cache
cache: back/vendor
	docker-compose run --rm fpm bin/console cache:clear

.PHONY: lint-back
lint-back: back/vendor
	docker-compose run --rm fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php --diff --dry-run
	docker-compose run --rm fpm vendor/bin/phpstan analyse src -c config/tests/phpstan.neon -l max

.PHONY: unit-back
unit-back: back/vendor
	docker-compose run --rm fpm vendor/bin/phpspec --config config/tests/phpspec.yaml run

.PHONY: use-case
use-case: back/vendor
	docker-compose run -e APP_ENV=test --rm fpm vendor/bin/behat --config config/tests/behat.yaml

.PHONY: critical-use-case
critical-use-case: front/node_modules
	docker-compose run cypress