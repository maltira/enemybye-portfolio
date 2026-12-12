# Enemybye Portfolio

Личное портфолио с проектами, навыками и активностью на GitHub. Фронтенд на React и TypeScript, API на Express, данные в MySQL.

![Скриншот портфолио](./src/shared/assets/images/portfolio-project-thumbnail.png)

## Локальный запуск

Понадобятся Docker Compose, Make и Node.js 22 для запуска Vite и сборки.

```bash
cp .env.example .env
```

Задайте в `.env` разные пароли для `MYSQL_ROOT_PASSWORD` и `MYSQL_PASSWORD`, затем запустите `make up`. Сайт откроется на `http://localhost:8080`. При первом запуске MySQL загрузит проекты и навыки из `db/init/`.

Для разработки с Vite выполните `npm ci` и `make dev`. Фронтенд будет доступен на `http://localhost:3000`, API из Docker — на `http://127.0.0.1:3001`.

## Сборка

`make build` собирает фронтенд в папку `dist/`.
