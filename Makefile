USER_ID?=1000
GROUP_ID?=1000

.PHONY: app-dev
app-dev: ~/.cache/yarn
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml up -d
	$(MAKE) dependencies
	$(MAKE) database

.PHONY: app-prod
app-prod:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose up -d --build
	docker-compose run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: deploy
deploy:
	DOCKER_HOST=ssh://root@vps784960.ovh.net COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose up -d
	docker-compose run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: down-prod
down-prod:
	docker-compose down -v --remove-orphan

.PHONY: down-dev
down-dev:
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml down -v --remove-orphan

.PHONY: down-critical-use-case
down-critical-use-case:
	docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml down -v --remove-orphan

.PHONY: down
down: down-prod down-dev down-critical-use-case

.PHONY: dependencies
dependencies: web/node_modules api/vendor

### Web
~/.cache/yarn:
	mkdir -p ~/.cache/yarn

.PHONY: fix-cs-web
fix-cs-web: web/node_modules ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" node yarn eslint --ext=jsx,ts,tsx src --fix

web/yarn.lock: web/package.json ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" node yarn install

web/node_modules: web/yarn.lock ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" node yarn install --frozen-lockfile
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" node yarn check --integrity

.PHONY: lint-web
lint-web: web/node_modules ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" node yarn eslint --ext=jsx,ts,tsx src

.PHONY: unit-web
unit-web: web/node_modules ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run -e CI=true --rm --user "$(USER_ID):$(GROUP_ID)" node yarn react-scripts test --env=jest-environment-jsdom-sixteen

.PHONY: web-tests
web-tests: lint-web unit-web

### Api
api/var:
	mkdir -p api/var

.PHONY: database
database: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console doctrine:database:drop --force --no-interaction
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console doctrine:database:create --no-interaction
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: fix-cs-api
fix-cs-api: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php

api/composer.lock: api/composer.json
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm composer update

api/vendor: api/composer.lock
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm composer install

.PHONY: cache
cache: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm bin/console cache:clear

.PHONY: lint-api
lint-api: api/vendor api/var
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php --diff --dry-run
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/phpstan analyse src -c config/tests/phpstan.neon -l max

.PHONY: unit-api
unit-api: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/phpspec --config config/tests/phpspec.yaml run

.PHONY: integration-api
integration-api: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run -e APP_ENV=test --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s integration

.PHONY: use-case
use-case: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run -e APP_ENV=test --rm --user "$(USER_ID):$(GROUP_ID)" fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s use-case

.PHONY: api-tests
api-tests: lint-api unit-api integration-api use-case

INIT=1
BUILD=1
.PHONY: critical-use-case
critical-use-case:
ifeq ($(BUILD),1)
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml build
endif
ifeq ($(INIT),1)
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml up -d
	$(MAKE) database
endif
	docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml run --entrypoint="cypress run --browser chrome" --rm cypress
