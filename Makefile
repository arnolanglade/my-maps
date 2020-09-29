front/yarn.lock: front/package.json
	docker-compose run --rm node yarn install

front/node_modules: front/yarn.lock
	docker-compose run --rm node yarn install --frozen-lockfile
	docker-compose run --rm node yarn check --integrity

.PHONY: up
up:
	docker-compose up -d

.PHONY: down
down:
	docker-compose down -v

.PHONY: dependencies
dependencies: front/node_modules

.PHONY: app-dev
app-dev: up dependencies
