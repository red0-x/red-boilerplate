# red-boilerplate app

The Next.js, Payload CMS, and MongoDB application. Setup, environment variables, and run commands are documented in the [repository README](../README.md).

Quick start from this directory:

```sh
bun install
cp .env.example .env   # set DATABASE_URI and PAYLOAD_SECRET
bun dev
```

The Tailwind v4 theme lives in `src/app/(app)/globals.css`. There is no `tailwind.config.js`; v4 reads the CSS theme.
