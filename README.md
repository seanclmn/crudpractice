# crudpractice

Minimal Node.js + TypeScript + Express 5 + node-postgres REST API.

## Setup

```sh
npm install
cp .env.example .env
docker compose up -d        # starts Postgres and runs db/init.sql on first boot
npm run dev                 # http://localhost:4000
```

## Scripts

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Run with auto-reload (tsx watch)      |
| `npm run build`     | Compile to `dist/`                    |
| `npm start`         | Run the compiled build                |
| `npm run typecheck` | Type-check without emitting           |

## Example resource: `/items`

```sh
curl localhost:4000/items
curl localhost:4000/items/1
curl -X POST localhost:4000/items -H 'Content-Type: application/json' -d '{"name":"foo","description":"bar"}'
curl -X PUT  localhost:4000/items/1 -H 'Content-Type: application/json' -d '{"name":"foo2"}'
curl -X DELETE localhost:4000/items/1
```

Add a resource: add a table to `db/init.sql`, copy `src/routes/items.ts`, mount it in `src/app.ts`.
`init.sql` only runs on an empty volume, so after schema changes either run the SQL yourself or `docker compose down -v && docker compose up -d` (this wipes data).
