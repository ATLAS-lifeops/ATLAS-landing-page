export type Lang = "ru" | "en";

export const i18n = {
  ru: {
    nav: {
      context: "Контекст",
      product: "Продукт",
      howItWorks: "Как это работает",
      forWhom: "Для кого",
      agents: "Агенты",
      launch: "Запуск",
    },
    gate: {
      title: "Выберите язык",
      subtitle: "Продолжить знакомство с ATLAS на русском или английском.",
      ru: "Русский",
      en: "English",
      core: "ATLAS Core",
      coreNote: "Личный штаб управления жизнью",
    },
    hero: {
      badge: "МУЛЬТИАГЕНТНЫЙ LIFE TRACKER В TELEGRAM",
      headline: "Верни день в управляемый ритм.",
      sub: "ATLAS помогает видеть состояние, держать фокус, отслеживать привычки и собирать день в понятную систему через Telegram.",
      cta: "Telegram канал",
      secondary: "Как это работает",
      taglineLead: "Разработанный для того, чтобы помочь вам",
      taglineAccent: "делать больше с меньшим стрессом",
    },
    chat: {
      title: "Один контекст. Один ритм.",
      sub: "Короткий чек-ин — и день собирается в систему.",
      user: "/checkin энергия 7 фокус 6 стресс 5",
      atlas:
        "Сегодня держим спокойный управляемый темп. Один главный фокус, короткий список дел и вечерняя рефлексия.",
      typing: "ATLAS печатает…",
    },
    problem: {
      title: "План есть. Системы нет.",
      text: "Задачи, состояние, привычки, сон, питание и движение часто живут отдельно. ATLAS собирает их в один ежедневный контекст.",
      cards: [
        "День начинается без ясного фокуса",
        "Состояние не влияет на план",
        "Привычки теряются в хаосе",
        "Рефлексия откладывается на потом",
      ],
    },
    product: {
      title: "Один Telegram-ритм для жизни.",
      subtitle:
        "ATLAS связывает состояние, фокус, задачи, привычки и рефлексию в один ежедневный цикл.",
      cycleHint: "Недельный отчёт возвращает контекст обратно в check-in",
      nodes: {
        checkin: {
          label: "Входной сигнал",
          title: "Ежедневный check-in",
          text: "Энергия · фокус · стресс · сон",
        },
        state: {
          label: "Контекст",
          title: "Состояние и энергия",
          text: "Ресурс дня · сон · перегруз",
        },
        focus: {
          label: "Приоритет",
          title: "Фокус дня",
          text: "Одна точка внимания",
        },
        tasks: {
          label: "План действий",
          title: "Задачи и планы",
          text: "Короткий список шагов под реальное состояние.",
        },
        report: {
          label: "Обратная связь",
          title: "Недельный отчёт",
          text: "Паттерны · выводы · рост",
        },
        fuel: {
          label: "Поддержка тела",
          title: "Питание и движение",
          text: "Без крайностей: еда, движение и восстановление как фон дня.",
        },
        habits: {
          label: "Повторяемость",
          title: "Привычки",
          text: "Минимальные действия, которые держат ритм.",
        },
      },
    },
    how: {
      title: "Как это работает",
      steps: [
        {
          label: "Утро",
          t: "Отметь состояние",
          d: "Энергия, фокус, стресс, сон и сигналы перегруза.",
        },
        {
          label: "День",
          t: "Получи реалистичный план",
          d: "ATLAS подстраивает день под твой контекст, а не под идеальный сценарий.",
        },
        {
          label: "Вечер",
          t: "Вернись к короткой рефлексии",
          d: "Система показывает ритм, паттерны и точки роста.",
        },
      ],
    },
    agents: {
      title: "Один бот. Несколько агентов для разных контуров жизни.",
      list: [
        ["ATLAS Core", "связывает сигналы и маршрутизирует запросы"],
        ["Planner", "фокус, задачи, день и неделя"],
        ["Habits", "привычки, дисциплина и повторяемость"],
        ["State", "энергия, стресс и текущее состояние"],
        ["Recovery", "сон, перегруз и восстановление"],
        ["Fuel", "питание без крайностей"],
        ["Movement", "движение и тренировки как часть жизни"],
        ["Report", "паттерны, выводы и прогресс"],
      ] as [string, string][],
    },
    who: {
      title: "Для тех, кто хочет не мотивацию, а систему.",
      subtitle:
        "ATLAS подходит тем, кто хочет не ещё один планер, а ежедневную систему для состояния, фокуса и повторяемости.",
      cards: [
        {
          label: "Загруженный день",
          title: "Занятые взрослые",
          text: "Когда задач много, ATLAS помогает выбрать главное и не терять состояние из виду.",
        },
        {
          label: "Возврат в ритм",
          title: "Люди, возвращающиеся в режим",
          text: "Не идеальный план, а мягкий контур: check-in, короткие шаги и возвращение без давления.",
        },
        {
          label: "Фокус",
          title: "Те, кто хочет держать фокус",
          text: "Один главный приоритет на день вместо бесконечного списка и распада внимания.",
        },
        {
          label: "Система жизни",
          title: "Те, кто собирает жизнь в систему",
          text: "Привычки, сон, питание, движение и рефлексия становятся частью одного ежедневного ритма.",
        },
      ],
    },
    launch: {
      title: "Запуск без лишнего интерфейса.",
      sub: "ATLAS можно запустить локально через Docker Compose, настроить на простой странице и пользоваться через Telegram.",
      steps: [
        ["Склонируй репозиторий", "git clone https://github.com/ATLAS-lifeops/ATLAS.git"],
        ["Перейди в проект", "cd ATLAS"],
        ["Запусти Docker Compose", "docker compose up --build -d"],
        ["Открой setup-страницу", "http://localhost:8080/setup"],
        ["Впиши Telegram-секреты", "Bot Token, username и режим запуска."],
        ["Начни с check-in", "Открой Telegram и напиши /start."],
      ] as [string, string][],
      github: "GitHub",
      telegram: "Запустить в Telegram",
    },
    footer: {
      change: "Изменить язык",
      github: "GitHub",
      telegram: "Telegram",
      docs: "Docs",
      safety:
        "ATLAS не является врачом, диетологом или медицинским специалистом. При серьёзных симптомах, боли, проблемах с дыханием, сердцем или давлением обращайтесь к профильному специалисту.",
    },
    theme: { light: "Светлая", dark: "Тёмная" },
  },
  en: {
    nav: {
      context: "Context",
      product: "Product",
      howItWorks: "How it works",
      forWhom: "For whom",
      agents: "Agents",
      launch: "Launch",
    },
    gate: {
      title: "Choose your language",
      subtitle: "Continue exploring ATLAS in Russian or English.",
      ru: "Русский",
      en: "English",
      core: "ATLAS Core",
      coreNote: "A personal HQ for your life",
    },
    hero: {
      badge: "MULTI-AGENT LIFE TRACKER IN TELEGRAM",
      headline: "Bring your day back into a manageable rhythm.",
      sub: "ATLAS helps you understand your state, keep focus, track habits and organize your day through Telegram.",
      cta: "Telegram channel",
      secondary: "How it works",
      taglineLead: "Designed to help you",
      taglineAccent: "do more with less stress",
    },
    chat: {
      title: "One context. One rhythm.",
      sub: "A short check-in — and the day comes together.",
      user: "/checkin energy 7 focus 6 stress 5",
      atlas:
        "Today we keep a calm manageable rhythm. One main focus, a short task list and an evening reflection.",
      typing: "ATLAS is thinking…",
    },
    problem: {
      title: "You have plans. But no system.",
      text: "Tasks, state, habits, sleep, nutrition and movement often live separately. ATLAS brings them into one daily context.",
      cards: [
        "The day starts without a clear focus",
        "Your state does not shape the plan",
        "Habits get lost in chaos",
        "Reflection is pushed aside",
      ],
    },
    product: {
      title: "One Telegram rhythm for life.",
      subtitle:
        "ATLAS connects state, focus, tasks, habits and reflection into one daily loop.",
      cycleHint: "The weekly report feeds context back into the next check-in",
      nodes: {
        checkin: {
          label: "Input signal",
          title: "Daily check-in",
          text: "Energy · focus · stress · sleep",
        },
        state: {
          label: "Context",
          title: "State & energy",
          text: "Day's resource · sleep · overload",
        },
        focus: {
          label: "Priority",
          title: "Daily focus",
          text: "One point of attention",
        },
        tasks: {
          label: "Action plan",
          title: "Tasks & plans",
          text: "A short list of steps shaped by your real state.",
        },
        report: {
          label: "Feedback",
          title: "Weekly report",
          text: "Patterns · insights · growth",
        },
        fuel: {
          label: "Body support",
          title: "Nutrition & movement",
          text: "No extremes — food, motion and recovery as the day's quiet backdrop.",
        },
        habits: {
          label: "Consistency",
          title: "Habits",
          text: "Minimal actions that hold the rhythm together.",
        },
      },
    },
    how: {
      title: "How it works",
      steps: [
        {
          label: "Morning",
          t: "Check in",
          d: "Energy, focus, stress, sleep and overload signals.",
        },
        {
          label: "Day",
          t: "Get a realistic plan",
          d: "ATLAS adjusts the day to your context, not to an ideal scenario.",
        },
        {
          label: "Evening",
          t: "Return for a short reflection",
          d: "The system shows rhythm, patterns and areas for growth.",
        },
      ],
    },
    agents: {
      title: "One bot. Several agents for different life loops.",
      list: [
        ["ATLAS Core", "connects signals and routes requests"],
        ["Planner", "focus, tasks, day and week"],
        ["Habits", "habits, discipline and consistency"],
        ["State", "energy, stress and current state"],
        ["Recovery", "sleep, overload and recovery"],
        ["Fuel", "nutrition without extremes"],
        ["Movement", "movement and training as part of life"],
        ["Report", "patterns, insights and progress"],
      ] as [string, string][],
    },
    who: {
      title: "For people who need a system, not more motivation.",
      subtitle:
        "ATLAS is for people who want not another planner, but a daily system for state, focus and consistency.",
      cards: [
        {
          label: "Loaded day",
          title: "Busy adults",
          text: "When there are too many tasks, ATLAS helps choose what matters and keep your state in view.",
        },
        {
          label: "Return to rhythm",
          title: "People rebuilding their rhythm",
          text: "Not a perfect plan, but a soft loop: check-in, short steps and returning without pressure.",
        },
        {
          label: "Focus",
          title: "Those who want to keep focus",
          text: "One main priority for the day instead of an endless list and fractured attention.",
        },
        {
          label: "Life system",
          title: "Those bringing life into one system",
          text: "Habits, sleep, nutrition, movement and reflection become part of one daily rhythm.",
        },
      ],
    },
    launch: {
      title: "Launch without unnecessary interface.",
      sub: "ATLAS can be opened as a Telegram bot or self-hosted with Docker Compose. In self-hosted mode, setup happens on a simple local page after launch.",
      steps: [
        ["Clone the repository", "git clone https://github.com/ATLAS-lifeops/ATLAS.git"],
        ["Enter the project", "cd ATLAS"],
        ["Run Docker Compose", "docker compose up --build -d"],
        ["Open the setup page", "http://localhost:8080/setup"],
        ["Enter Telegram secrets", "Bot Token, username and launch mode."],
        ["Start with a check-in", "Open Telegram and send /start."],
      ] as [string, string][],
      github: "GitHub",
      telegram: "Launch in Telegram",
    },
    footer: {
      change: "Change language",
      github: "GitHub",
      telegram: "Telegram",
      docs: "Docs",
      safety:
        "ATLAS is not a doctor, dietitian or medical specialist. If you experience serious symptoms, pain, breathing issues, heart concerns or blood pressure problems, contact a qualified professional.",
    },
    theme: { light: "Light", dark: "Dark" },
  },
};
