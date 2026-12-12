# Portfolio Project
Минималистичное и производительное веб-портфолио, построенное на архитектуре **Feature-Sliced Design (FSD)**.

<p align="center">
  <img src="./src/shared/assets/images/portfolio-project-thumbnail.png" alt="Превью портфолио" width="100%" />
</p>

---

## 🛠 Стек технологий

- **Frontend:** React 19, TypeScript, Vite
- **API и данные:** Node.js 22, Express 5, MySQL 8.4
- **Стилизация:** SCSS
- **Архитектура:** Feature-Sliced Design (FSD)
- **Инфраструктура:** Docker, Nginx Alpine, Docker Compose

---

## ✨ Ключевые особенности

- **Feature-Sliced Design:** Масштабируемая структура с разделением на слои (`app`, `pages`, `widgets`, `features`, `entities`, `shared`)
- **Плавные CSS-анимации:** Каскадный `fadeInUp / fadeInDown` на чистом CSS
- **Production-Ready Docker:** Двухэтапная сборка (Node 22 -> Nginx Alpine)
- **100% Адаптивность:** Полная оптимизация под экраны от 360px до 4K

---

## 📂 Структура проекта (FSD)

```text
src/
├── app/          # Инициализация приложения, глобальные стили и переменные
├── pages/        # Страницы приложения (HomePage)
├── widgets/      # Крупные композиционные блоки (Header, Hero, Bio, ProjectsSection, GithubActivity, Footer)
├── features/     # Пользовательские фичи (ProjectModal)
├── entities/     # Бизнес-сущности и карточки (Project, Skill)
└── shared/       # Переиспользуемый UI (Modal, Tag, LinkButton), хуки, ассеты и конфиги
```

---

## 🚀 Команды управления (Makefile / npm)

### Локальная разработка

Скопируйте `.env.example` в `.env` и задайте разные пароли для `MYSQL_ROOT_PASSWORD` и `MYSQL_PASSWORD`. MySQL применит схему и загрузит стартовый каталог проектов и навыков при первом запуске с пустым томом.

```bash
cp .env.example .env
npm ci
make up
make dev
```

`make up` публикует API на `127.0.0.1:3001`. Vite на порту `3000` перенаправляет туда `/api/projects` и `/api/skills`. MySQL доступен внутри сети Compose. Для локального редактирования записей используйте `docker compose exec db mysql -uroot -p portfolio`. Обложки лежат в `public/projects/`, иконки навыков — в `public/skills/`. В базе хранятся пути к файлам.

### Инициализация БД

При первом запуске с пустым томом Docker выполняет три файла из `db/init/` по порядку.

- `001-projects.sql` создаёт таблицы проектов и фотографий и заполняет каталог проектов.
- `002-skills.sql` создаёт таблицу навыков и добавляет десять записей.
- `003-reader.sql` настраивает доступ на чтение для пользователя Docker `portfolio_reader`.

На виртуальном хостинге импортируйте `001-projects.sql` и `002-skills.sql` в пустую базу. Право `SELECT` для учётной записи API на `projects`, `project_photos` и `skills` настройте через панель хостинга. В существующей базе достаточно создать таблицу `project_photos` по схеме в `001-projects.sql` и дать учётной записи API право читать её.

### Фотографии проекта

Поместите файлы в `public/projects/` и добавьте пути в таблицу `project_photos`. `sort_order` задаёт порядок снимков внутри проекта. Обложка из `projects` автоматически показывается первой. Если обложки нет, первым будет фото с наименьшим `sort_order`.

```sql
SET NAMES utf8mb4;

INSERT INTO project_photos (project_id, sort_order, image_url, alt_text) VALUES
    ('notely', 10, '/projects/notely-editor.webp', 'Редактор публикаций Notely'),
    ('notely', 20, '/projects/notely-profile.webp', 'Профиль автора в Notely');
```

### Сборка продакшен-бандла
```bash
make build      # или: npm run build
```

### Предпросмотр сборки
```bash
make build
make preview    # использует запущенный локальный API
```

### Docker
```bash
make up                 # сайт на localhost:8080, API на localhost:3001
make down               # остановка контейнеров с сохранением базы
make restart            # Пересборка и перезапуск
make logs               # Просмотр логов (или: make logs c=portfolio)
```
