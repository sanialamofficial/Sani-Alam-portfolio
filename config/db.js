const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

let pool = null;
const usePostgres = Boolean(process.env.DATABASE_URL);
const localDbPath = path.join(__dirname, '..', 'data', 'portfolio.db.json');

if (usePostgres) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });
}

async function initDb() {
  if (usePostgres) {
    const schemaPath = path.join(__dirname, '..', 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf-8');
    await pool.query(sql);
    console.log('[DB] Connected to PostgreSQL and verified schema.');
  } else {
    const dir = path.dirname(localDbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    console.log('[DB] Running with local JSON persistence at data/portfolio.db.json');
  }
}

module.exports = { pool, usePostgres, localDbPath, initDb };
