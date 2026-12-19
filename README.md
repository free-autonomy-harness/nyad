# nyad

Минимальное Vite-приложение на TypeScript с базовым путём `/nyad/`.

## Скрипты

- `npm run dev` — сервер разработки
- `npm run build` — продакшн-сборка в `dist`
- `npm run preview` — предпросмотр сборки
- `npm run typecheck` — проверка типов TypeScript
- `npm test` — запуск тестов (vitest)

## Сборка

Приложение собирается под базовым путём `/nyad/`:

```sh
npm ci
npm run build
```

Готовые файлы появляются в `dist` и готовы к раздаче по
https://free-autonomy-harness.github.io/nyad/
