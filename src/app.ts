import Fastify from "fastify";
import helmet from "@fastify/helmet";
import { itemsRoutes } from "./routes/items.js";

export const app = Fastify({ logger: true });

app.setErrorHandler((err, req, reply) => {
  const status = (err as { statusCode?: number }).statusCode;
  if (status && status < 500) {
    reply.status(status).send({ error: (err as Error).message });
    return;
  }
  req.log.error(err);
  reply.status(500).send({ error: "Internal server error" });
});

await app.register(helmet);

app.get("/health", async () => ({ ok: true }));

await app.register(itemsRoutes, { prefix: "/items" });
