// Import the PGlite library
import { PGlite } from '@electric-sql/pglite';

// Initialize an in-memory Postgres database
const db = new PGlite('./pgdata');

async function main() {
  // Create a table
  await db.exec(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL
    );
  `);

  // Insert data
  await db.query(
    'INSERT INTO users (name, email) VALUES ($1, $2)',
    ['Far', 'far@example.com']
  );

  await db.query(
    'INSERT INTO users (name, email) VALUES ($1, $2)',
    ['Alice', 'alice@example.com']
  );

  // Query data
  const result = await db.query('SELECT * FROM users');
  console.log(result.rows);
}

main().catch(console.error);
