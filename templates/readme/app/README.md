<!--
  README template for an application or service (web app, API, internal tool).
  Replace "App Name" and the example values. Delete any section you don't need.
-->

# App Name

One sentence that says what the app does and who uses it.

![Screenshot of App Name](docs/screenshot.png)

## Features

- **Feature one:** what the user can do.
- **Feature two:** what the user can do.
- **Feature three:** what the user can do.

## Getting started

### Requirements

- Node.js 20 or later
- PostgreSQL 16

### Run it locally

```sh
git clone https://github.com/your-org/your-repo.git
cd your-repo
cp .env.example .env      # then fill in the values
npm install
npm run dev               # opens http://localhost:3000
```

### Configuration

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | A long random string |
| `LOG_LEVEL` | No | `debug`, `info` (default) or `error` |

## Common tasks

| Task | Command |
|---|---|
| Run tests | `npm test` |
| Lint and format | `npm run lint` |
| Database migrations | `npm run migrate` |
| Production build | `npm run build` |

## Project structure

```
src/
├── app/         # pages and routes
├── components/  # shared UI
├── lib/         # business logic
└── db/          # schema and migrations
```

More detail in [ARCHITECTURE.md](ARCHITECTURE.md).

## Deployment

How and where it's deployed, in two or three lines. Link to a runbook if there is one.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Questions? See [SUPPORT.md](SUPPORT.md).

## License

[MIT](LICENSE) © Your Organization
