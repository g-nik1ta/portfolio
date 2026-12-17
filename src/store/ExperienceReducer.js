const defaultState = {
    companies: [
        {
            id: 1,
            href: "https://it-transformation.com.ua/",
            logo: "it_transformation.jpg",
            logo_alt: "it_transformation_logo",
            job_title: "Frontend Engineer Intern",
            company_name: "IT Transformation",
            skills: [
                "Vue",
                "Vuex",
                "Vuetify",
                "HTML",
                "CSS",
                "JavaScript",
                "Keycloak",
            ],
        },
        {
            id: 2,
            href: "https://spekter.site/",
            logo: "spekter.jpg",
            logo_alt: "spekter_logo",
            job_title: "Junior Full Stack developer",
            company_name: "Spekter",
            skills: [
                "Laravel",
                "PHP",
                "MySQL",
                "ReactJS",
                "Redux",
                "HTML",
                "CSS",
                "JavaScript",
                "Sass",
                "jQuery",
            ],
        },
        {
            id: 3,
            href: "https://yeducoders.com/",
            logo: "yeDuCoders.jpg",
            logo_alt: "yellow-duck-coders_logo",
            job_title: "Full Stack developer",
            company_name: "Yellow Duck Coders",
            skills: [
                "JavaScript",
                "Laravel",
                "PHP",
                "PostgreSQL",
                "Vue",
                "Pinia",
                "Vuetify",
                "TypeScript",
                "React",
                "Tailwind",
                "Sass",
                "Vite",
                "SQL",
                "Node.js",
            ],
        },
        {
            id: 4,
            href: "https://www.instagram.com/traffic__jet/",
            logo: "trafficJet.jpg",
            logo_alt: "traffic-jet_logo",
            job_title: "Full Stack developer",
            company_name: "Traffic Jet",
            skills: [
                "Laravel",
                "PHP",
                "Vue",
                "Pinia",
                "JavaScript",
                "PostgreSQL",
                "Tailwind",
                "Sass",
                "Quasar",
                "Vite",
                "SQL",
                "CI/CD",
                "Telegram Bot API",
                "Webpack",
            ],
        },
        {
            id: 5,
            // Без ссылки: это не компания, а контрактная работа на нескольких проектах.
            href: null,
            logo: "freelance.svg",
            logo_alt: "freelance_logo",
            job_title: "Full Stack Engineer — iGaming & FinTech",
            company_name: "Freelance / Contract",
            skills: [
                "Claude Code",
                "AI Agents",
                "Laravel",
                "PHP",
                "Vue",
                "TypeScript",
                "Inertia.js",
                "Tailwind",
                "PostgreSQL",
                "Redis",
                "Docker",
                "GitHub Actions",
                "Cloudflare",
                "Payment APIs",
                "Telegram Bot API",
                "Playwright",
            ],
        },
    ],

    companies_translations: [
        {
            id: 1,
            companyId: 1,
            lang: "ru",
            date: "Декабрь 2022 - Март 2023",
            description:
                "Участвовал в разработке веб-приложений с использованием Vue и Vuetify. Реализовал авторизацию пользователей через Keycloak.",
            achievements: [],
        },
        {
            id: 2,
            companyId: 1,
            lang: "ua",
            date: "Грудень 2022 - Березень 2023",
            description:
                "Брав участь у розробці веб-застосунків з використанням Vue та Vuetify. Реалізував авторизацію користувачів через Keycloak.",
            achievements: [],
        },
        {
            id: 3,
            companyId: 1,
            lang: "en",
            date: "December 2022 - March 2023",
            description:
                "Participated in the development of web applications using Vue and Vuetify. Implemented user authorization via Keycloak.",
            achievements: [],
        },

        {
            id: 4,
            companyId: 2,
            lang: "ru",
            date: "Май 2023 - Июнь 2024",
            description:
                "Занимался разработкой и поддержкой веб-сайтов и проектов на Laravel. Принимал участие во фронтенд и в бэкенд разработке, интеграции с базами данных и настройке серверов.",
            achievements: [
                "Реализовал функционал на Laravel для нескольких коммерческих проектов.",
                "Оптимизировал работу сайтов, улучшив скорость загрузки и SEO.",
                "Применил React и Redux для создания интерактивных интерфейсов.",
            ],
        },
        {
            id: 5,
            companyId: 2,
            lang: "ua",
            date: "Травень 2023 - Червень 2024",
            description:
                "Працював над розробкою та підтримкою веб-сайтів і проєктів на Laravel. Брав участь у фронтенд та бекенд розробці, інтеграції з базами даних та налаштуванні серверів.",
            achievements: [
                "Реалізував функціонал на Laravel для кількох комерційних проєктів.",
                "Оптимізував роботу сайтів, покращивши швидкість завантаження та SEO.",
                "Застосував React і Redux для створення інтерактивних інтерфейсів.",
            ],
        },
        {
            id: 6,
            companyId: 2,
            lang: "en",
            date: "May 2023 - June 2024",
            description:
                "Worked on developing and supporting websites and projects on Laravel. Participated in frontend and backend development, database integration and server setup.",
            achievements: [
                "Implemented functionality on Laravel for several commercial projects.",
                "Optimized website performance, improving loading speed and SEO.",
                "Used React and Redux to create interactive interfaces.",
            ],
        },

        {
            id: 7,
            companyId: 3,
            lang: "ru",
            date: "Июнь 2024 — Сентябрь 2025",
            description:
                "Как член большой международной команды, я работал над разработкой масштабной ERP-системы с гибкой архитектурой, использованием CI/CD и процессом code-review. Участвовал в ежедневных митингах с заказчиком и сотрудничал с другими командами, обеспечивая качественную интеграцию модулей и стабильность продукта. Также занимался поддержкой уже запущенных продуктов.",
            achievements: [
                "Успешно реализовал ключевые модули ERP-системы, что оптимизировали бизнес-процессы клиента.",
                "Углубил экспертизу в планировании и менеджменте задач, работая в условиях часто изменяющихся требований.",
                "Наладил эффективное взаимодействие с другими командами, что сократило время согласования и интеграции.",
                "Поддержал и усовершенствовал несколько существующих продуктов, повысив их стабильность и производительность.",
            ],
        },
        {
            id: 8,
            companyId: 3,
            lang: "ua",
            date: "Червень 2024 - Вересень 2025",
            description:
                "Як член великої міжнародної команди, я працював над розробкою масштабної ERP-системи з гнучкою архітектурою, використанням CI/CD та процесом code-review. Брав участь у щоденних мітингах із замовником та співпрацював з іншими командами, забезпечуючи якісну інтеграцію модулів і стабільність продукту. Також займався підтримкою вже запущених продуктів.",
            achievements: [
                "Успішно реалізував ключові модулі ERP-системи, що оптимізували бізнес-процеси клієнта.",
                "Поглибив експертизу в плануванні та менеджменті задач, працюючи в умовах часто змінюваних вимог.",
                "Налагодив ефективну взаємодію з іншими командами, що скоротило час узгодження та інтеграції.",
                "Підтримав і вдосконалив кілька існуючих продуктів, підвищивши їхню стабільність та продуктивність.",
            ],
        },
        {
            id: 9,
            companyId: 3,
            lang: "en",
            date: "June 2024 - September 2025",
            description:
                "As a member of a large international team, I worked on the development of a large-scale ERP system with a flexible architecture, using CI/CD and a code review process. Participated in daily meetings with the customer and collaborated with other teams, ensuring high-quality integration of modules and product stability. Also supported already launched products.",
            achievements: [
                "Successfully implemented key modules of the ERP system, which optimized the client's business processes.",
                "Deepened my expertise in planning and task management, working in conditions of frequently changing requirements.",
                "Established effective interaction with other teams, which reduced the time of approval and integration.",
                "Supported and improved several existing products, increasing their stability and performance.",
            ],
        },

        {
            id: 10,
            companyId: 4,
            lang: "ru",
            date: "Сентябрь 2025 - Август 2026",
            description:
                "Разрабатывал и поддерживал веб-платформу в сфере Affiliate (iGaming), ориентированную на создание и управление PWA-приложениями. Основной фокус - разработка админ-панели с широким функционалом: управление доменами, лендингами, push-уведомлениями, доступами и аналитикой. Участвовал как во фронтенд, так и в бэкенд разработке, проектировании архитектуры и интеграциях с внешними сервисами. Также взаимодействовал с пользователями продукта, помогая решать технические вопросы и повышать стабильность системы.",
            achievements: [
                "Реализовал динамическое обновление данных в реальном времени (live preview в iframe), улучшив UX при настройке PWA.",
                "Создал и развивал Telegram-бота для мониторинга доменов (HTTPs, SSL, DNS записи, Cloudflare, Namecheap) с автоматическими уведомлениями.",
                "Настроил и использовал cron-процессы для автоматизации проверок и фоновых задач.",
                "Оптимизировал взаимодействие фронтенда и бэкенда, повысив отзывчивость и стабильность системы.",
                "Обеспечивал техническую поддержку пользователей, оперативно диагностируя и устраняя проблемы.",
            ],
        },
        {
            id: 11,
            companyId: 4,
            lang: "ua",
            date: "Вересень 2025 - Серпень 2026",
            description:
                "Розробляв та підтримував веб-платформу у сфері Affiliate (iGaming), орієнтовану на створення та управління PWA-додатками. Основний фокус – розробка адмін-панелі з широким функціоналом: управління доменами, лендингами, push-повідомленнями, доступами та аналітикою. Брав участь як у фронтенді, так і в бекенді розробці, проєктуванні архітектури та інтеграціях із зовнішніми сервісами. Також взаємодіяв із користувачами продукту, допомагаючи вирішувати технічні питання та підвищувати стабільність системи.",
            achievements: [
                "Реалізував динамічне оновлення даних у реальному часі (live preview в iframe), покращивши UX при налаштуванні PWA.",
                "Створив та розвивав Telegram-бота для моніторингу доменів (HTTPs, SSL, DNS записи, Cloudflare, Namecheap) з автоматичними повідомленнями.",
                "Налаштував та використовував cron-процеси для автоматизації перевірок та фонових завдань.",
                "Оптимізував взаємодію фронтенду та бекенду, підвищивши чуйність і стабільність системи.",
                "Забезпечував технічну підтримку користувачів, оперативно діагностуючи та усуваючи проблеми.",
            ],
        },
        {
            id: 12,
            companyId: 4,
            lang: "en",
            date: "September 2025 - August 2026",
            description:
                "Developed and supported a web platform in the Affiliate (iGaming) sector, focused on creating and managing PWA applications. The primary focus was developing an admin panel with extensive functionality: managing domains, landing pages, push notifications, access, and analytics. Participated in both front-end and back-end development, architecture design, and integration with external services. I also interacted with product users, helping resolve technical issues and improve system stability.",
            achievements: [
                "Implemented dynamic data updates in real time (live preview in iframe), improving the user experience when setting up a PWA.",
                "Created and developed a Telegram bot for domain monitoring (HTTPs, SSL, DNS records, Cloudflare, Namecheap) with automatic notifications.",
                "Configured and used cron processes to automate checks and background tasks.",
                "Optimized frontend and backend interactions, increasing system responsiveness and stability.",
                "Provided technical support to users, promptly diagnosing and resolving issues.",
            ],
        },
        {
            id: 13,
            companyId: 5,
            lang: "ru",
            date: "Октябрь 2026 - настоящее время",
            description:
                "Работаю на контракте над несколькими iGaming-проектами: онлайн-казино, ставки на спорт и платежная инфраструктура. Отвечаю за полный цикл - от поиска и подключения платежных систем до фронтенда, бэкенда, серверов, доменов и деплоя. Создал с нуля новое онлайн-казино и параллельно развиваю действующую платформу LuxSpino. В работе активно использую AI: Claude Code и команды субагентов под моим управлением, с код-ревью, автотестами и формализованным процессом выкладки.",
            achievements: [
                "Выстроил AI-ассистированный процесс разработки: Claude Code и параллельные субагенты в отдельных git worktree, каждая задача - отдельный PR с ревью, тестами и чеклистом QA.",
                "Запустил прием платежей с нуля: подобрал платежные системы, вел переговоры с провайдерами и открытие мерчант-аккаунтов, интегрировал каскад провайдеров (карты и криптовалюта) с HMAC-подписанными вебхуками, протестировал в sandbox и вывел в прод.",
                "Разработал с нуля новое онлайн-казино примерно за месяц: собственный движок игр с provably fair (7 игр), кошелек на журнале транзакций, защищенный от race condition при одновременных операциях, KYC с шифрованием документов, GDPR, инструменты ответственной игры, мультиязычность и SEO, админка с ролями и аналитикой, E2E-тесты и CI/CD с автодеплоем.",
                "Развиваю действующую платформу LuxSpino (казино и ставки на спорт): подключил крипто-депозиты (9 сетей USDT/USDC), расширил спортивный раздел и промо-механики, добавил новые языки; регулярно выпускаю релизы в прод с бэкапом и планом отката.",
                "Администрирую инфраструктуру проектов: серверы и деплой по SSH, Docker, домены, DNS и SSL в Cloudflare.",
                "Разработал Telegram-бота партнерской аналитики: регистрация, промокоды, статистика из БД платформы через read-only доступ, push-уведомления; развернул в Docker.",
            ],
        },
        {
            id: 14,
            companyId: 5,
            lang: "ua",
            date: "Жовтень 2026 - теперішній час",
            description:
                "Працюю на контракті над кількома iGaming-проєктами: онлайн-казино, ставки на спорт і платіжна інфраструктура. Відповідаю за повний цикл - від пошуку та підключення платіжних систем до фронтенду, бекенду, серверів, доменів і деплою. Створив з нуля нове онлайн-казино і паралельно розвиваю чинну платформу LuxSpino. У роботі активно використовую AI: Claude Code і команди субагентів під моїм керуванням, з код-рев'ю, автотестами та формалізованим процесом викладки.",
            achievements: [
                "Вибудував AI-асистований процес розробки: Claude Code і паралельні субагенти в окремих git worktree, кожне завдання - окремий PR з рев'ю, тестами та чеклистом QA.",
                "Запустив прийом платежів з нуля: підібрав платіжні системи, вів переговори з провайдерами та відкриття мерчант-акаунтів, інтегрував каскад провайдерів (картки та криптовалюта) з HMAC-підписаними вебхуками, протестував у sandbox і вивів у прод.",
                "Розробив з нуля нове онлайн-казино приблизно за місяць: власний рушій ігор з provably fair (7 ігор), гаманець на журналі транзакцій, захищений від race condition при одночасних операціях, KYC із шифруванням документів, GDPR, інструменти відповідальної гри, мультимовність і SEO, адмінка з ролями та аналітикою, E2E-тести та CI/CD з автодеплоєм.",
                "Розвиваю чинну платформу LuxSpino (казино та ставки на спорт): підключив крипто-депозити (9 мереж USDT/USDC), розширив спортивний розділ і промо-механіки, додав нові мови; регулярно випускаю релізи в прод з бекапом і планом відкату.",
                "Адмініструю інфраструктуру проєктів: сервери та деплой через SSH, Docker, домени, DNS і SSL у Cloudflare.",
                "Розробив Telegram-бота партнерської аналітики: реєстрація, промокоди, статистика з БД платформи через read-only доступ, push-повідомлення; розгорнув у Docker.",
            ],
        },
        {
            id: 15,
            companyId: 5,
            lang: "en",
            date: "October 2026 - Present",
            description:
                "Working on contract across several iGaming projects: online casinos, sports betting and payment infrastructure. I own the full cycle - from sourcing and integrating payment providers to frontend, backend, servers, domains and deployment. Created a new online casino from scratch while evolving the existing LuxSpino platform. AI is a core part of my workflow: Claude Code and teams of sub-agents under my direction, backed by code review, automated tests and a formalized release process.",
            achievements: [
                "Set up an AI-assisted development workflow: Claude Code with parallel sub-agents in separate git worktrees, every task delivered as its own PR with review, tests and a QA checklist.",
                "Launched payment acceptance from scratch: researched payment systems, negotiated with providers and opened merchant accounts, integrated a provider cascade (cards and crypto) with HMAC-signed webhooks, tested in sandbox and released to production.",
                "Developed a new online casino from scratch in about a month: an in-house provably fair game engine (7 games), a ledger-based wallet protected against race conditions, KYC with document encryption, GDPR, responsible gambling tools, multilingual support with SEO, an admin panel with roles and analytics, E2E tests and CI/CD with auto-deploy.",
                "Evolving the LuxSpino platform already in production (casino and sports betting): added crypto deposits (9 USDT/USDC networks), expanded the sports section and promo mechanics, added new languages; ship regular production releases with backups and rollback plans.",
                "Manage project infrastructure: servers and SSH deployment, Docker, domains, DNS and SSL in Cloudflare.",
                "Developed a partner analytics Telegram bot: sign-up, promo codes, stats from the platform database via read-only access, push notifications; deployed with Docker.",
            ],
        },
    ],
};

export const ExperienceReducer = (state = defaultState, action) => {
    switch (action.type) {
        default:
            return state;
    }
};
