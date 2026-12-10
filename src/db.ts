import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Prevent unhandled error events on idle clients from crashing the express app

pool.on("error", (err) => {
  console.error("Unexpected postgres idle error", err)
})


