# sport (FORGE / 8)

- **Стек**: React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + `@google/genai`. PWA + автономний HTML (`FORGE-8-single.html`). Хостинг: GitHub Pages (`https://hubaluna.github.io/sport/`).
- **UI/UX вимоги**:
  - Темна палітра (`#111310`, `#191D16`, `#21271D`, акцент `#CEFA42`), шрифти `Oswald` / `Manrope` / `JetBrains Mono`.
  - Активний екран тренування має суворо вміщуватись у `100dvh` без вертикального скролу; тач-цілі ≥44px; без нативних `alert`/`confirm`/`prompt`.
  - Заминка видалена (`cooldown: null`).
- **Команди**:
  - `npm run dev` — дев-сервер (`:3000`)
  - `npm run lint` — `tsc --noEmit`
  - `npm run test` — `tsx tests/engine.test.ts`
  - `npm run build` — прод-збірка
  - `npm run build:single` — збірка `FORGE-8-single.html`
