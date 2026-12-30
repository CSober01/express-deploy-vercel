import pg from "pg";

const { Pool } = pg;

if (!process.env.CONNECTION_STRING) {
  throw new Error("CONNECTION_STRING is not set. Add it to your .env file.");
}

const pool = new Pool({
  connectionString: process.env.CONNECTION_STRING,
  ssl: { rejectUnauthorized: false },
});

export default pool;
