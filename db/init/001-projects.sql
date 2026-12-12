SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    category ENUM('Frontend', 'Backend', 'Full-stack', 'ML') NOT NULL,
    description TEXT NOT NULL,
    tags JSON NOT NULL,
    highlights JSON NOT NULL,
    github_url VARCHAR(2048),
    figma_url VARCHAR(2048),
    thumbnail_small VARCHAR(512),
    thumbnail_large VARCHAR(512),
    year CHAR(4) NOT NULL,
    sort_order INT UNSIGNED NOT NULL
) DEFAULT CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS project_photos (
    project_id VARCHAR(100) NOT NULL,
    sort_order INT UNSIGNED NOT NULL,
    image_url VARCHAR(512) NOT NULL,
    alt_text VARCHAR(255),
    PRIMARY KEY (project_id, sort_order),
    FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
) DEFAULT CHARACTER SET utf8mb4;

INSERT INTO projects (
    id, title, subtitle, category, description, tags, highlights, github_url, figma_url,
    thumbnail_small, thumbnail_large, year, sort_order
) VALUES
    (
        'enemybye-portfolio',
        'Enemybye Portfolio',
        'Минималистичное портфолио full-stack разработчика и UX/UI дизайнера',
        'Frontend',
        'Персональное веб-портфолио для презентации проектов, навыков и опыта. Проект построен на React, TypeScript и Vite с использованием Feature-Sliced Design для разделения приложения на независимые и переиспользуемые слои.',
        '["React","TypeScript","Vite","SCSS","FSD"]',
        '["Архитектура Feature-Sliced Design с разделением приложения на независимые слои","Адаптивная верстка с поддержкой мобильных устройств","Плавные CSS-анимации без сторонних animation-библиотек","Компонентная структура с переиспользуемыми UI-элементами"]',
        'https://github.com/maltira/enemybye-portfolio',
        'https://www.figma.com/design/ZypndvHD18XS6fImiruqlg/Portfolio---Enemybye?node-id=1-2&t=taP3kCorgt5cSTHB-1',
        '/projects/portfolio-project-thumbnail-600.webp',
        '/projects/portfolio-project-thumbnail-1280.webp',
        '2026',
        10
    ),
    (
        'kkt-project',
        'Fintech Dashboard',
        'Распределённая платформа для обработки и аналитики кассовых чеков',
        'Full-stack',
        'Высоконагруженная микросервисная платформа для генерации, валидации, обработки и аналитики кассовых чеков. Система объединяет React-дашборд, набор Go-сервисов, потоковую обработку данных через Apache Kafka и Spark, а также PostgreSQL для хранения и аналитики.',
        '["Go","React","TypeScript","Python","PostgreSQL","Apache Kafka","Apache Spark","Docker"]',
        '["Микросервисная архитектура с отдельными сервисами генерации, валидации, аналитики и REST API","Потоковая обработка чеков через Apache Kafka и Apache Spark Structured Streaming","Многоэтапная валидация чеков с дедупликацией, in-memory cache и проверкой бизнес-логики","Интерактивный React-дашборд с Apache ECharts и обновлениями в реальном времени через WebSocket","Мониторинг системы с Prometheus и Grafana и контейнеризация инфраструктуры через Docker Compose"]',
        'https://github.com/maltira/kkt-project',
        'https://www.figma.com/design/LGPkrhYrMrJ3Fme7icyYnX/KKT?node-id=0-1&t=taP3kCorgt5cSTHB-1',
        '/projects/kkt-project-thumbnail-600.webp',
        '/projects/kkt-project-thumbnail-1280.webp',
        '2026',
        20
    ),
    (
        'chavo-project',
        'Chavo Messenger',
        'Микросервисный real-time мессенджер на Go & React',
        'Full-stack',
        'Real-time мессенджер в одном репозитории: микросервисный backend на Go и клиентская часть на React и TypeScript. Backend разделён на сервисы авторизации, пользователей и чатов с API Gateway, а обмен сообщениями в реальном времени строится на WebSocket, Kafka и Redis.',
        '["Go","Kafka","WebSocket","PostgreSQL","Redis","gRPC","React","TypeScript","Zustand","Tanstack Query"]',
        '["Микросервисная архитектура с отдельными сервисами авторизации, пользователей и чатов","API Gateway как единая точка входа для клиентских запросов с взаимодействием через gRPC между сервисами","Real-time обмен сообщениями через WebSocket","Асинхронное взаимодействие сервисов через Kafka, Redis для быстрого хранения и обмена данными","Управление состоянием клиента с помощью Zustand и Tanstack Query","Компонентная архитектура на React и TypeScript","Контейнеризация сервисов и инфраструктуры с помощью Docker Compose"]',
        'https://github.com/maltira/chavo-project',
        'https://www.figma.com/design/AJ1GRYduabJrLfzYBETS4X/Chavo?node-id=0-1&t=taP3kCorgt5cSTHB-1',
        '/projects/chavo-project-thumbnail-600.webp',
        '/projects/chavo-project-thumbnail-1280.webp',
        '2026',
        30
    ),
    (
        'notely',
        'Notely',
        'Социальная платформа для публикаций и подписок',
        'Full-stack',
        'Веб-платформа, где можно оформлять публикации, подписываться на авторов и получать уведомления в реальном времени. Клиент на React и микросервисы на Go собраны в одном репозитории.',
        JSON_ARRAY('React', 'TypeScript', 'Go', 'PostgreSQL', 'gRPC', 'Kafka', 'Redis', 'MinIO', 'Tiptap'),
        JSON_ARRAY(
            'Редактор на Tiptap с форматированием текста, вставкой изображений и сохранением черновиков',
            'Подписки на авторов и уведомления в реальном времени через Kafka и WebSocket',
            'API-шлюз с REST для клиента и gRPC между сервисами'
        ),
        'https://github.com/maltira/notely',
        'https://www.figma.com/design/4PhDPjcNfz3QovyOKzgScL/Notely?node-id=7-794&t=taP3kCorgt5cSTHB-1',
        '/projects/notely-project-thumbnail-600.webp',
        '/projects/notely-project-thumbnail-1280.webp',
        '2026',
        50
    ),
    (
        'veil',
        'Veil',
        'VPN-клиент для Linux и Windows',
        'Full-stack',
        'С Veil можно включить VPN на компьютере и переключиться на другой сервер, если связь тормозит. На главном экране видно, работает ли соединение и сколько трафика осталось по подписке.',
        JSON_ARRAY('Electron', 'React', 'TypeScript', 'Xray-core', 'Tailwind CSS'),
        JSON_ARRAY(
            'Подписки и отдельные серверы можно держать в одном месте. Veil принимает ссылки VLESS, VMess, Trojan и Shadowsocks',
            'Veil сравнивает задержку серверов и может сам выбрать, к какому подключиться',
            'Можно использовать системный прокси или подключить весь компьютер в режиме TUN. Туннель охватывает и программы без настроек прокси',
            'Если сайт перестал загружаться, статус подключения и журнал помогают проверить, работает ли VPN'
        ),
        'https://github.com/maltira/veil-releases/releases/latest',
        NULL,
        '/projects/veil-project-thumbnail-600.webp',
        '/projects/veil-project-thumbnail-1280.webp',
        '2026',
        1
    ),
    (
        'clinic-schedule',
        'Расписание клиники',
        'Веб-приложение для планирования работы медицинского персонала',
        'Full-stack',
        'Веб-приложение для составления графиков работы клиники. В общем календаре ответственные за расписание видят, кто дежурит, кто отсутствует и в какие дни отделению может не хватить сотрудников. У каждого сотрудника есть личный календарь с его графиком.',
        JSON_ARRAY('React', 'TypeScript', 'SCSS', 'Python', 'FastAPI', 'MySQL', 'Docker'),
        JSON_ARRAY(
            'Планирование смен, отпусков, больничных и командировок.',
            'Поиск сотрудников и фильтрация расписания по подразделениям, должностям и типам событий.',
            'Предупреждения о пересечениях в графике и нехватке персонала.',
            'Просмотр списка доступных кандидатов на замену по датам.',
            'Личное расписание на месяц и год, сводки по укомплектованности отделений.'
        ),
        NULL,
        NULL,
        '/projects/clinic-schedule-project-thumbnail-600.webp',
        '/projects/clinic-schedule-project-thumbnail-1280.webp',
        '2026',
        2
    ),
    (
        'prompt-guard',
        'Prompt Guard',
        'Защитный шлюз для ИИ-ассистентов, которые работают с почтой',
        'ML',
        'Prompt Guard проверяет входящие письма и отмечает скрытые команды, которые могут сбить ИИ-ассистента с задачи. Это помогает решить, какое письмо можно передать ассистенту для пересказа, сортировки или подготовки ответа.',
        JSON_ARRAY('Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'JavaScript', 'Docker'),
        JSON_ARRAY(
            'В веб-интерфейсе можно проверить письмо и сравнить вердикты нескольких детекторов.',
            'Шлюз принимает обычный текст и HTML и показывает текст, который может быть скрыт при просмотре письма.',
            'Детекторы сравниваются по точности, задержке и стоимости на отдельной выборке из 450 примеров на русском и английском.',
            'Каскад сначала использует быстрый детектор и обращается к языковой модели для спорных случаев.'
        ),
        'https://github.com/maltira/prompt-guard',
        NULL,
        '/projects/prompt-guard-project-thumbnail-600.webp',
        '/projects/prompt-guard-project-thumbnail-1280.webp',
        '2026',
        3
    )
ON DUPLICATE KEY UPDATE id = projects.id;

INSERT INTO project_photos (project_id, sort_order, image_url, alt_text) VALUES
    ('veil', 10, '/projects/veil-servers.webp', 'Список серверов Veil'),
    ('veil', 20, '/projects/veil-logs.webp', 'Журнал событий Veil'),
    ('veil', 30, '/projects/veil-settings.webp', 'Настройки Veil'),
    ('veil', 40, '/projects/veil-appearance.webp', 'Внешний вид Veil'),
    ('veil', 50, '/projects/veil-about.webp', 'Раздел «О приложении» Veil'),
    ('clinic-schedule', 10, '/projects/clinic-schedule-profile.webp', 'Профиль сотрудника с годовым календарём'),
    ('clinic-schedule', 20, '/projects/clinic-schedule-analytics.webp', 'Аналитика и отчёты по расписанию клиники')
ON DUPLICATE KEY UPDATE sort_order = project_photos.sort_order;
