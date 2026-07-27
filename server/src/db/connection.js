import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import initSqlJs from 'sql.js';
import { seedIfEmpty } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'falcon.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

let db = null;

export async function initDb() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    db = new SQL.Database();
    db.run(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  }

  seedIfEmpty(db);
  saveDb();

  return db;
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized — call initDb() first');
  }
  return db;
}

export function saveDb() {
  fs.writeFileSync(DB_PATH, Buffer.from(getDb().export()));
}
