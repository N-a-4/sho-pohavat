# ШоПохавать — Starter v0.1

## Быстрый запуск
1) `docker compose up -d`
2) Скопируй `.env.example` → `.env` и заполни `BOT_TOKEN` и `WEBAPP_URL`.
3) `npm install`
4) `npm run db:migrate && npm run db:seed`
5) `npm run dev`
6) В отдельном окне: `ngrok http 3000` → URL вставь в `.env` как `WEBAPP_URL`, перезапусти `npm run dev`.
7) В @BotFather: /setdomain и /setmenubutton на `WEBAPP_URL`.
