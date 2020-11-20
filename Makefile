USER_ID?=1000
GROUP_ID?=1000

### DEV
.PHONY: up-dev
up-dev: ~/.cache/yarn
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml up -d

.PHONY: app-dev
app-dev: up-dev dependencies db db-schema fixtures

.PHONY: down-dev
down-dev:
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml down -v --remove-orphan

### PROD
.PHONY: prod-images
prod-images:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose build web fpm

.PHONY: up-prod
up-prod:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose up -d

.PHONY: app-prod
app-prod: prod-images up-prod
	docker-compose run --rm fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: down-prod
down-prod:
	docker-compose down -v --remove-orphan

.PHONY: deploy
deploy: export DOCKER_HOST=ssh://root@vps784960.ovh.net
deploy: app-prod

### END TO END
.PHONY: down-critical-use-case
down-critical-use-case:
	docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml down -v --remove-orphan

.PHONY: down
down: down-prod down-dev down-critical-use-case

### DEPS
.PHONY: dependencies
dependencies: web/node_modules api/vendor

### WEB
~/.cache/yarn:
	mkdir -p ~/.cache/yarn

web/yarn.lock: web/package.json
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm node yarn install

web/node_modules: web/yarn.lock ~/.cache/yarn
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm node yarn install --frozen-lockfile
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm node yarn check --integrity

.PHONY: lint-web
lint-web: web/node_modules
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run --rm node yarn eslint --ext=jsx,ts,tsx src --fix

.PHONY: unit-web
unit-web: web/node_modules
	docker-compose  -f docker-compose.yaml -f docker-compose.dev.yaml run -e CI=true --rm node yarn react-scripts test --env=jest-environment-jsdom-sixteen

.PHONY: web-tests
web-tests: lint-web unit-web

### API
~/.cache/composer:
	mkdir -p ~/.cache/composer

api/var:
	mkdir -p api/var

.PHONY: db
db: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console doctrine:database:drop --force --no-interaction
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console doctrine:database:create --no-interaction

.PHONY: db-schema
db-schema: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: fixtures
fixtures: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console fixtures:load

api/composer.lock: api/composer.json
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm composer update

api/vendor: api/composer.lock ~/.cache/composer
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm composer install

.PHONY: cache
cache: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console cache:clear

.PHONY: lint-yaml
lint-yaml: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console lint:yaml config --parse-tags

.PHONY: lint-container
lint-container: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console lint:container

.PHONY: lint-twig
lint-twig: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm bin/console lint:twig emails

.PHONY: cs
cs: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php

.PHONY: phpstan
phpstan: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm vendor/bin/phpstan analyse src -c config/tests/phpstan.neon -l max

.PHONY: lint-api
lint-api: api/vendor api/var lint-yaml lint-container lint-twig cs phpstan

.PHONY: unit-api
unit-api: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run --rm fpm vendor/bin/phpspec --config config/tests/phpspec.yaml run

.PHONY: integration
integration: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run -e APP_ENV=test --rm fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s integration --append-snippets

.PHONY: use-case
use-case: api/vendor
	docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml run -e APP_ENV=test --rm fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s use-case --append-snippets

.PHONY: api-tests
api-tests: lint-api unit-api integration use-case

.PHONY: critical-use-case
critical-use-case:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose -f docker-compose.yaml -f docker-compose.end-to-end.yaml run --entrypoint="cypress run --browser chrome" --rm cypress
