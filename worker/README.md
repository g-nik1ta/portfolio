# portfolio-contact (Cloudflare Worker)

Принимает заявку с формы контактов портфолио и пересылает её в Telegram.
Токен бота хранится в секретах Cloudflare, а не в коде сайта.

## Первый деплой

Все команды выполняются из папки `worker/`.

1. **Перевыпустить токен бота.** В Telegram откройте @BotFather → `/revoke` → выберите бота.
   Скопируйте новый токен. Старый с этого момента перестаёт работать.
2. **Завести аккаунт Cloudflare** (бесплатный план): https://dash.cloudflare.com/sign-up
3. **Поставить зависимости и залогиниться:**
   ```
   npm install
   npx wrangler login
   ```
   Откроется браузер, нужно разрешить доступ.
4. **Задать секреты** (каждая команда спросит значение):
   ```
   npx wrangler secret put TELEGRAM_BOT_TOKEN
   npx wrangler secret put TELEGRAM_CHAT_ID
   ```
   При первом запуске wrangler может предложить создать воркер — соглашайтесь.
5. **Задеплоить:**
   ```
   npm run deploy
   ```
   В конце будет адрес вида `https://portfolio-contact.<ваш-поддомен>.workers.dev`.
6. **Прописать адрес в сайт.** В корневом `.env.local`:
   ```
   REACT_APP_CONTACT_ENDPOINT=https://portfolio-contact.<ваш-поддомен>.workers.dev
   ```
7. **Проверить локально** (`npm start` в корне), отправить тестовую заявку,
   потом задеплоить сайт как обычно (`npm run deploy` в корне).

## Полезное

- `npm run logs` — живые логи воркера (видно ошибки Telegram).
- `npm run dev` — локальный запуск на http://localhost:8787. Нужен файл `.dev.vars`
  (скопировать из `.dev.vars.example`).
- Разрешённые сайты и часовой пояс — в `wrangler.toml` (`ALLOWED_ORIGINS`, `TIMEZONE`).
  После изменения — снова `npm run deploy`.
