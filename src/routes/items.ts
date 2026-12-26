import type { FastifyPluginAsync } from "fastify";
import { pool } from "../db.js";

// Example resource — copy this file as a template for your own.

type IdParams = { id: string };
type ItemBody = { name?: unknown; description?: unknown } | undefined;

export const itemsRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async () => {
    const { rows } = await pool.query("SELECT * FROM items ORDER BY id");
    return rows;
  });

  app.get<{ Params: IdParams }>("/:id", async (req, reply) => {
    const { rows } = await pool.query("SELECT * FROM items WHERE id = $1", [req.params.id]);
    if (rows.length === 0) return reply.status(404).send({ error: "Not found" });
    return rows[0];
  });

  app.post<{ Body: ItemBody }>("/", async (req, reply) => {
    const { name, description } = req.body ?? {};
    if (typeof name !== "string" || name.trim() === "") {
      return reply.status(400).send({ error: "name is required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO items (name, description) VALUES ($1, $2) RETURNING *",
      [name, description ?? null],
    );
    return reply.status(201).send(rows[0]);
  });

  app.put<{ Params: IdParams; Body: ItemBody }>("/:id", async (req, reply) => {
    const { name, description } = req.body ?? {};
    if (typeof name !== "string" || name.trim() === "") {
      return reply.status(400).send({ error: "name is required" });
    }
    const { rows } = await pool.query(
      "UPDATE items SET name = $1, description = $2 WHERE id = $3 RETURNING *",
      [name, description ?? null, req.params.id],
    );
    if (rows.length === 0) return reply.status(404).send({ error: "Not found" });
    return rows[0];
  });

  app.delete<{ Params: IdParams }>("/:id", async (req, reply) => {
    const { rowCount } = await pool.query("DELETE FROM items WHERE id = $1", [req.params.id]);
    if (rowCount === 0) return reply.status(404).send({ error: "Not found" });
    return reply.status(204).send();
  });
};
