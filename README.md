# ATLAS Landing

Лендинг ATLAS — мультиагентного life tracker / life operating system в Telegram.
Проект собран на Vite, React и Tailwind CSS, production-сборка отдается через nginx.

## Структура

```text
.
├── .github/workflows/      # CI/CD для GitHub Pages
├── src/
│   ├── app/                # React-приложение и секции лендинга
│   ├── assets/             # Изображения и брендовые ассеты
│   └── styles/             # Глобальные стили, токены и анимации
├── infra/
│   ├── compose/            # Локальный запуск production-сборки
│   ├── docker/             # Production image: Vite build + nginx
│   └── nginx/              # SPA-конфиг nginx
├── docs/                   # Атрибуции, guidelines и справочные материалы
├── package.json
└── vite.config.ts
```

## Локальный запуск

```bash
npm install
npm run dev
```

Vite выведет локальный адрес, обычно `http://localhost:5173`.

## Запуск через Docker

```bash
docker compose -f infra/compose/docker-compose.yml up --build -d
```

Сайт будет доступен на `http://localhost:18081`.

Остановить контейнер:

```bash
docker compose -f infra/compose/docker-compose.yml down
```

## Production build

```bash
npm run build
```

Готовые статические файлы появятся в `dist/`.

## GitHub Pages

Деплой настроен через GitHub Actions: `.github/workflows/deploy-pages.yml`.
После push в ветку `main` или `master` workflow соберет проект и опубликует `dist` на GitHub Pages.

В настройках репозитория нужно выбрать источник Pages: `GitHub Actions`.
