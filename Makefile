USER_ID?=1000
GROUP_ID?=1000

.PHONY: down
down: down-prod down-dev down-critical-use-case

### DEV
.PHONY: up-dev
up-dev: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
up-dev: ~/.cache/yarn
	docker-compose up -d

.PHONY: app-dev
app-dev: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
app-dev: up-dev dependencies db db-migration fixtures

.PHONY: down-dev
down-dev: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
down-dev:
	docker-compose down -v --remove-orphan

### PROD
.PHONY: prod-images
prod-images:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose build web fpm

.PHONY: up-prod
up-prod:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose up -d

.PHONY: app-prod
app-prod: prod-images up-prod db-migration

.PHONY: down-prod
down-prod:
	docker-compose down -v --remove-orphan

.PHONY: deploy
deploy:
	$(MAKE) prod-images
	docker image save my-maps/web:prod | DOCKER_HOST=ssh://root@vps784960.ovh.net docker image load
	docker image save my-maps/php:prod | DOCKER_HOST=ssh://root@vps784960.ovh.net docker image load
	DOCKER_HOST=ssh://root@vps784960.ovh.net $(MAKE) up-prod
	DOCKER_HOST=ssh://root@vps784960.ovh.net $(MAKE) db-migration
	#DOCKER_HOST=ssh://root@vps784960.ovh.net docker system prune -f

### Database
.PHONY: db
db: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
db: api/vendor
	docker-compose run --rm fpm bin/console doctrine:database:drop --force --no-interaction
	docker-compose run --rm fpm bin/console doctrine:database:create --no-interaction

.PHONY: db-migration
db-migration:
	docker-compose run --rm fpm bin/console doctrine:migrations:migrate --no-interaction

.PHONY: db-backup
db-backup: export DOCKER_HOST=ssh://root@vps784960.ovh.net
db-backup:
	docker-compose exec -T database pg_dump -U my-maps my-maps > dump.sql

.PHONY: db-restore
db-restore:
	docker-compose exec -T database psql -U my-maps my-maps < dump.sql

.PHONY: fixtures
fixtures: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
fixtures: api/vendor
	docker-compose run --rm fpm bin/console fixtures:load

### Application dependencies
.PHONY: dependencies
dependencies: web/node_modules api/vendor

### WEB
~/.cache/yarn:
	mkdir -p ~/.cache/yarn

web/yarn.lock: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
web/yarn.lock: web/package.json
	docker-compose run --rm node yarn install

web/node_modules: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
web/node_modules: web/yarn.lock ~/.cache/yarn
	docker-compose run --rm node yarn install --frozen-lockfile
	docker-compose run --rm node yarn check --integrity

.PHONY: lint-web
lint-web: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
lint-web: web/node_modules
	docker-compose run --rm node yarn eslint --ext=jsx,ts,tsx src --fix

.PHONY: unit-web
unit-web: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
unit-web: web/node_modules
	docker-compose run -e CI=true --rm node yarn react-scripts test --env=jest-environment-jsdom-sixteen

.PHONY: web-tests
web-tests: lint-web unit-web

### API
~/.cache/composer:
	mkdir -p ~/.cache/composer

api/var:
	mkdir -p api/var

api/composer.lock: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
api/composer.lock: api/composer.json
	docker-compose run --rm fpm composer update

api/vendor: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
api/vendor: api/composer.lock ~/.cache/composer
	docker-compose run --rm fpm composer install

.PHONY: cache
cache: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
cache: api/vendor
	docker-compose run --rm fpm bin/console cache:clear

.PHONY: lint-yaml
lint-yaml: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
lint-yaml: api/vendor
	docker-compose run --rm fpm bin/console lint:yaml config --parse-tags

.PHONY: lint-container
lint-container: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
lint-container: api/vendor
	docker-compose run --rm fpm bin/console lint:container

.PHONY: lint-twig
lint-twig: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
lint-twig: api/vendor
	docker-compose run --rm fpm bin/console lint:twig emails

.PHONY: cs
cs: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
cs: api/vendor
	docker-compose run --rm fpm vendor/bin/php-cs-fixer fix --config=config/tests/php-cs-fixer.php

.PHONY: phpstan
phpstan: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
phpstan: api/vendor
	docker-compose run --rm fpm vendor/bin/phpstan analyse src -c config/tests/phpstan.neon -l max

.PHONY: lint-api
lint-api: api/vendor api/var lint-yaml lint-container lint-twig cs phpstan

.PHONY: unit-api
unit-api: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
unit-api: api/vendor
	docker-compose run --rm fpm vendor/bin/phpspec --config config/tests/phpspec.yaml run

.PHONY: integration
integration: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
integration: api/vendor
	docker-compose run -e APP_ENV=test --rm fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s integration --append-snippets

.PHONY: use-case
use-case: export COMPOSE_FILE=docker-compose.yaml:docker-compose.dev.yaml
use-case: api/vendor
	docker-compose run -e APP_ENV=test --rm fpm vendor/bin/behat --config config/tests/behat.yaml --format progress -s use-case --append-snippets

.PHONY: api-tests
api-tests: lint-api unit-api integration use-case

### END TO END (not used for now...)
.PHONY: down-critical-use-case
down-critical-use-case: export COMPOSE_FILE=docker-compose.yaml:docker-compose.end-to-end.yaml
down-critical-use-case:
	docker-compose down -v --remove-orphan

.PHONY: critical-use-case
critical-use-case: export COMPOSE_FILE=docker-compose.yaml:docker-compose.end-to-end.yaml
critical-use-case:
	COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose run --entrypoint="cypress run --browser chrome" --rm cypress
