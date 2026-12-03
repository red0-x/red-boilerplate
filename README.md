# Red Boilerplate

A starter for Next.js apps with TypeScript, Tailwind CSS v4, shadcn/ui, Payload CMS, and MongoDB.

The app lives in [`red-boilerplate/`](red-boilerplate/). The repository root only holds this README, so run installation commands from the nested directory.

## Requirements

- [Bun](https://bun.sh) 1.2 or newer, or Node.js 20 or newer with npm
- MongoDB 6 or newer, running locally or reachable through a connection string

## Install and run

```sh
git clone https://github.com/red0-x/red-boilerplate.git
cd red-boilerplate/red-boilerplate
bun install
cp .env.example .env
```

Edit `.env` and set both required variables:

```sh
DATABASE_URI=mongodb://127.0.0.1:27017/red-boilerplate
PAYLOAD_SECRET=<output of: openssl rand -hex 32>
```

Then start the development server:

```sh
bun dev
```

Open <http://localhost:3000> for the app and <http://localhost:3000/admin> to create the first admin user.

Production builds use the same variables:

```sh
bun run build
bun start
```

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URI` | yes | MongoDB connection string |
| `PAYLOAD_SECRET` | yes | Signs auth tokens and sessions; generate with `openssl rand -hex 32` |

`src/payload.config.ts` throws at startup when either variable is missing, so a bad deploy fails with the variable name instead of a driver error. The example values live in [`red-boilerplate/.env.example`](red-boilerplate/.env.example).

## Project layout

- `red-boilerplate/src/app/(app)/` contains the frontend routes and components.
- `red-boilerplate/src/app/(payload)/` contains the Payload admin and API routes.
- `red-boilerplate/src/collections/` defines the Payload collections.
- `red-boilerplate/src/payload.config.ts` wires Payload, MongoDB, and the editor.
- `red-boilerplate/src/app/(app)/globals.css` holds the Tailwind v4 theme and the red palette. There is no JavaScript Tailwind config; v4 is configured in CSS.

## License

MIT
