# Lumo

Спокойная цифровая поддержка для близких.

## Локальный запуск

```bash
pnpm install
pnpm dev
```

## Сборка

```bash
pnpm build
```

Готовый клиент собирается в `dist/client`.

## Cloudflare Workers

Проект подготовлен для Worker Static Assets через `wrangler.toml`:

```bash
npx wrangler deploy
```

Для Cloudflare Pages Git integration используй:

- Build command: `pnpm build`
- Build output directory: `dist/client`
