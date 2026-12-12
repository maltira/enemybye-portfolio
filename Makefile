.PHONY: dev build preview up down restart frontend logs clean

COMPOSE := docker compose -f compose.yaml -f compose.dev.yaml

dev:
	@npm run dev

build:
	@npm run build

preview:
	@npm run preview

# Docker Commands
up:
	@$(COMPOSE) up -d --build

down:
	@$(COMPOSE) down

restart:
	@$(COMPOSE) down
	@$(COMPOSE) up -d --build

frontend:
	@npm run dev

logs:
	@$(COMPOSE) logs -f $(c)
