Задача: доработать текущий лендинг ATLAS в Figma.

Контекст:
ATLAS — это мультиагентный life tracker / life operating system в Telegram. Это не спортивное приложение. Спорт, питание, восстановление и движение — только отдельные контуры жизни, а не центральное позиционирование.

Главная идея:
ATLAS помогает человеку видеть своё состояние, держать фокус, отслеживать привычки, собирать день в систему и возвращать жизнь в управляемый ритм через Telegram.

Нужно сохранить текущий премиальный минималистичный стиль, но сделать лендинг более живым, технологичным, глубоким и визуально связанным с идеей мультиагентной системы.

Общее направление:

* premium minimal
* editorial tech
* light/dark theme
* graphite / white / silver / electric blue / cyan accent
* много воздуха
* тонкие линии
* мягкие тени
* glass / elevated surfaces
* connected nodes
* diamond / rhombus motif
* hexagon accents
* ощущение “личный штаб управления жизнью”
* ощущение “система связей”, а не набор карточек

Важно:

* Не превращать ATLAS в фитнес-продукт.
* Не делать тренировки главным смыслом лендинга.
* Не использовать фейковые отзывы.
* Не делать медицинских обещаний.
* Не позиционировать ATLAS как врача, диетолога, терапевта или медицинского специалиста.
* Не перегружать интерфейс.
* Не делать дизайн похожим на generic SaaS template.
* Не делать слишком яркие градиенты.
* Не делать дешёвый particle-background.

Референсы:
Использовать как визуальные ориентиры:

* https://www.figma.com/community/file/1530578704157510341
* https://pin.it/2q6qA2GK2
* https://pin.it/1fbkkzE58
* https://pin.it/1syQBiUX5

Дополнительный mood reference:
анимированные ромбовидные узлы на фоне, похожие по идее на connected diamond network: тонкие связи, ромбы, медленное движение, ощущение живой системы.

1. Первый экран выбора языка

Нужно убрать постоянный переключатель языка RU/EN из header.

Вместо этого при первом входе пользователь должен выбрать язык, на котором хочет продолжить:

* Русский
* English

Сделать это как premium welcome language gate.

Визуально:

* затемнённый или слегка blurred background
* по центру большой контейнер
* внутри контейнера крупный логотип ATLAS
* логотип должен быть большим, центрированным и выглядеть как главный вход в систему
* под логотипом заголовок выбора языка
* ниже две премиальные кнопки: Русский и English
* кнопки должны быть крупными, красивыми, с active/hover состояниями
* использовать thin border, subtle glow, soft shadow
* кнопки можно сделать как две большие карточки или premium segmented choice
* фон контейнера: glass/elevated surface
* добавить лёгкое cyan/electric blue свечение вокруг логотипа или активной кнопки
* language gate должен ощущаться как “вход в ATLAS”, а не как обычный popup

RU текст:
Заголовок:
Выберите язык

Подзаголовок:
Продолжить знакомство с ATLAS на русском или английском.

Кнопки:
Русский
English

EN текст:
Title:
Choose your language

Subtitle:
Continue exploring ATLAS in Russian or English.

Buttons:
Русский
English

После выбора языка:

* пользователь попадает на лендинг
* header не содержит RU/EN toggle
* в footer можно оставить маленькую ссылку:
  RU: Изменить язык
  EN: Change language

2. Большой логотип в language gate

Логотип ATLAS в контейнере выбора языка должен быть главным визуальным элементом.

Требования:

* центрирован
* крупный
* использовать текущий hexagon/ATLAS mark
* можно добавить тонкое свечение
* можно поместить знак в большую rounded/glass рамку
* вокруг можно добавить очень тонкую сеть ромбовидных узлов
* логотип должен выглядеть премиально, как “ядро системы”

Идея:
Пользователь сначала видит ATLAS Core, затем выбирает язык и входит в систему.

3. Переключатель темы

Переключатель темы оставить в header.

Сделать его более премиальным:

* Светлая / Тёмная
* или иконки солнце / луна
* compact control
* thin border
* active state
* subtle glow
* мягкий hover
* визуально должен сочетаться с header и кнопками

Важно:

* theme toggle остаётся доступным после выбора языка
* language toggle в header больше не нужен

4. Анимированный фон connected diamond network

Добавить на задний фон живую сеть ромбовидных узлов.

Визуальная идея:
На фоне медленно движется сеть diamond/rhombus nodes, соединённых тонкими линиями. Узлы слегка дрейфуют, линии мягко пульсируют, иногда появляется слабое cyan/electric-blue свечение.

Смысл:
ATLAS связывает разные сигналы жизни в единую систему:

* состояние
* фокус
* привычки
* задачи
* восстановление
* питание
* движение
* рефлексия
* прогресс

Требования:

* использовать ромбы / diamond nodes, не круглые частицы
* линии должны быть тонкими
* движение должно быть очень медленным
* opacity низкая
* в light theme фон почти прозрачный голубовато-серый
* в dark theme фон чуть заметнее с cyan/blue glow
* не мешать чтению текста
* не перекрывать карточки
* не создавать ощущение дешёвого particle шаблона
* эффект должен быть премиальным и системным
* можно использовать в hero и между секциями
* можно делать как несколько background layers

5. Обновить hero

Сместить позиционирование от спорта к life tracker.

RU badge:
МУЛЬТИАГЕНТНЫЙ LIFE TRACKER В TELEGRAM

RU headline:
Верни день в управляемый ритм.

RU subheadline:
ATLAS помогает видеть состояние, держать фокус, отслеживать привычки и собирать день в понятную систему через Telegram.

RU CTA:
Запустить в Telegram

RU secondary CTA:
Как это работает

EN badge:
MULTI-AGENT LIFE TRACKER IN TELEGRAM

EN headline:
Bring your day back into a manageable rhythm.

EN subheadline:
ATLAS helps you understand your state, keep focus, track habits and organize your day through Telegram.

EN CTA:
Launch in Telegram

EN secondary CTA:
How it works

6. Обновить Telegram chat preview

Сделать preview life-oriented, а не training-oriented.

RU user:
/checkin энергия 7 фокус 6 стресс 5

RU ATLAS:
Сегодня держим спокойный управляемый темп. Один главный фокус, короткий список дел и вечерняя рефлексия.

EN user:
/checkin energy 7 focus 6 stress 5

EN ATLAS:
Today we keep a calm manageable rhythm. One main focus, a short task list and an evening reflection.

Визуально:

* premium Telegram card
* не как обычный screenshot
* HTML/CSS-style mockup
* light/dark aware
* аккуратные bubbles
* subtle shadow
* минимальные детали
* можно добавить tiny status “ATLAS is thinking...” / “ATLAS печатает...”

7. Problem section

Обновить текст, чтобы не было sports-first фокуса.

RU title:
План есть. Системы нет.

RU text:
Задачи, состояние, привычки, сон, питание и движение часто живут отдельно. ATLAS собирает их в один ежедневный контекст.

RU cards:
01 — День начинается без ясного фокуса
02 — Состояние не влияет на план
03 — Привычки теряются в хаосе
04 — Рефлексия откладывается на потом

EN title:
You have plans. But no system.

EN text:
Tasks, state, habits, sleep, nutrition and movement often live separately. ATLAS brings them into one daily context.

EN cards:
01 — The day starts without a clear focus
02 — Your state does not shape the plan
03 — Habits get lost in chaos
04 — Reflection is pushed aside

8. Product section

RU title:
Один Telegram-ритм для жизни.

RU items:

* Ежедневный check-in
* Фокус дня
* Задачи и планы
* Привычки
* Энергия и восстановление
* Питание и движение
* Недельный отчёт

EN title:
One Telegram rhythm for life.

EN items:

* Daily check-in
* Daily focus
* Tasks and plans
* Habits
* Energy and recovery
* Nutrition and movement
* Weekly report

9. How it works section

Добавить стрелки между узлами.

Сейчас карточки выглядят изолированно. Нужно показать flow:

01 → 02 → 03

Desktop:

* карточки горизонтально
* между карточками тонкие стрелки
* arrowheads с cyan/electric blue акцентом
* можно использовать слегка изогнутые линии
* стрелки должны быть частью системы, не просто декором

Mobile:

* карточки вертикально
* стрелки вниз

RU steps:
01 — Отметь состояние
Энергия, фокус, стресс, сон и сигналы перегруза.

02 — Получи реалистичный план
ATLAS подстраивает день под твой контекст, а не под идеальный сценарий.

03 — Вернись к короткой рефлексии
Система показывает ритм, паттерны и точки роста.

EN steps:
01 — Check in
Energy, focus, stress, sleep and overload signals.

02 — Get a realistic plan
ATLAS adjusts the day to your context, not to an ideal scenario.

03 — Return for a short reflection
The system shows rhythm, patterns and areas for growth.

10. Agents section as network diagram

Переработать секцию агентов в визуальную схему.

Идея:
ATLAS Core — центральный узел. Остальные агенты расположены вокруг него и соединены линиями.

Центр:
ATLAS Core

Вокруг:

* Planner
* Habits
* State
* Recovery
* Fuel
* Movement
* Report

Визуально:

* Core в центре
* вокруг 6–7 узлов
* тонкие линии от Core к каждому агенту
* можно использовать diamond / hexagon nodes
* Core может иметь лёгкое свечение
* от Core может идти subtle pulse
* линии могут слегка светиться
* должно ощущаться как multi-agent life system
* не делать перегруженную sci-fi схему
* сохранить читаемость

Desktop:
radial / orbital layout.

Tablet/mobile:
Core-first layout:

* Core сверху или в центре
* ниже сетка агентов
* линии можно оставить декоративными

RU title:
Один бот. Несколько агентов для разных контуров жизни.

RU agents:
ATLAS Core — связывает сигналы и маршрутизирует запросы
Planner — фокус, задачи, день и неделя
Habits — привычки, дисциплина и повторяемость
State — энергия, стресс и текущее состояние
Recovery — сон, перегруз и восстановление
Fuel — питание без крайностей
Movement — движение и тренировки как часть жизни
Report — паттерны, выводы и прогресс

EN title:
One bot. Several agents for different life loops.

EN agents:
ATLAS Core — connects signals and routes requests
Planner — focus, tasks, day and week
Habits — habits, discipline and consistency
State — energy, stress and current state
Recovery — sleep, overload and recovery
Fuel — nutrition without extremes
Movement — movement and training as part of life
Report — patterns, insights and progress

Важно:
Не использовать Coach как главный видимый термин, если это делает продукт спортивным. Лучше Movement или Coach / Movement.

11. For whom section

Обновить аудитории.

RU title:
Для тех, кто хочет не мотивацию, а систему.

RU cards:

* Занятые взрослые
* Люди, возвращающиеся в режим
* Те, кто хочет держать фокус
* Те, кто собирает привычки, сон, питание и движение в одну систему

EN title:
For people who need a system, not more motivation.

EN cards:

* Busy adults
* People rebuilding their rhythm
* Those who want to keep focus
* Those bringing habits, sleep, nutrition and movement into one system

Убрать “спортсмены-любители” как отдельную основную аудиторию.

12. Launch section

Переработать “Запуск без лишнего интерфейса” в красивый launch workflow.

RU title:
Запуск без лишнего интерфейса.

RU subtitle:
ATLAS можно открыть как Telegram-бота или запустить локально через Docker Compose. В self-hosted режиме настройка происходит на простой странице после запуска.

RU self-hosted flow:
01 — Склонируй репозиторий
git clone https://github.com/ATLAS-lifeops/ATLAS.git

02 — Перейди в проект
cd ATLAS

03 — Запусти Docker Compose
docker compose up --build -d

04 — Открой setup-страницу
http://localhost:8080/setup

05 — Впиши Telegram-секреты
Bot Token, username и режим запуска.

06 — Начни с check-in
Открой Telegram и напиши /start.

EN title:
Launch without unnecessary interface.

EN subtitle:
ATLAS can be opened as a Telegram bot or self-hosted with Docker Compose. In self-hosted mode, setup happens on a simple local page after launch.

EN self-hosted flow:
01 — Clone the repository
git clone https://github.com/ATLAS-lifeops/ATLAS.git

02 — Enter the project
cd ATLAS

03 — Run Docker Compose
docker compose up --build -d

04 — Open the setup page
http://localhost:8080/setup

05 — Enter Telegram secrets
Bot Token, username and launch mode.

06 — Start with a check-in
Open Telegram and send /start.

Buttons:
RU:

* GitHub
* Запустить в Telegram

EN:

* GitHub
* Launch in Telegram

GitHub URL:
https://github.com/ATLAS-lifeops/ATLAS

Визуально:

* premium launch workflow
* не как сухая документация
* terminal/code-style cards для команд
* numbered stepper
* тонкие линии между шагами
* можно добавить copy icons рядом с командами
* GitHub button должна быть красивой и заметной
* Telegram button может быть primary
* секция должна выглядеть как polished product launch path

13. Footer

Добавить:
RU: Изменить язык
EN: Change language

Оставить:

* GitHub
* Telegram
* Docs
* safety note

Safety note RU:
ATLAS не является врачом, диетологом или медицинским специалистом. При серьёзных симптомах, боли, проблемах с дыханием, сердцем или давлением обращайтесь к профильному специалисту.

Safety note EN:
ATLAS is not a doctor, dietitian or medical specialist. If you experience serious symptoms, pain, breathing issues, heart concerns or blood pressure problems, contact a qualified professional.

14. Общая полировка

Проверить:

* отступы между секциями
* карточки в светлой теме
* карточки в тёмной теме
* hover states
* border contrast
* shadow depth
* читаемость крупных заголовков
* mobile layout
* чтобы фоновые анимации не мешали
* чтобы flow arrows и network diagram не выглядели перегруженно
* чтобы language gate выглядел как premium entry point
* чтобы большой логотип в language gate был центрирован и визуально сильный

15. Главное ощущение после доработки

Лендинг должен считываться так:

ATLAS — это не фитнес-бот.
ATLAS — это мультиагентный life tracker в Telegram.

Он связывает:

* состояние
* фокус
* задачи
* привычки
* восстановление
* питание
* движение
* рефлексию
* прогресс

В одну управляемую ежедневную систему.
