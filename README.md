# crudpractice

Minimal Node.js + TypeScript + Fastify 5 + node-postgres REST API.

## Setup

```sh
yarn install
cp .env.example .env
docker compose up -d        # starts Postgres and runs db/init.sql on first boot
yarn dev                    # http://localhost:4000
```

## Scripts

| Script           | What it does                     |
| ---------------- | -------------------------------- |
| `yarn dev`       | Run with auto-reload (tsx watch) |
| `yarn build`     | Compile to `dist/`               |
| `yarn start`     | Run the compiled build           |
| `yarn typecheck` | Type-check without emitting      |

## Example resource: `/items`

```sh
curl localhost:4000/items
curl localhost:4000/items/1
curl -X POST localhost:4000/items -H 'Content-Type: application/json' -d '{"name":"foo","description":"bar"}'
curl -X PUT  localhost:4000/items/1 -H 'Content-Type: application/json' -d '{"name":"foo2"}'
curl -X DELETE localhost:4000/items/1
```

Add a resource: add a table to `db/init.sql`, copy `src/routes/items.ts`, register it in `src/app.ts`.
`init.sql` only runs on an empty volume, so after schema changes either run the SQL yourself or `docker compose down -v && docker compose up -d` (this wipes data).
