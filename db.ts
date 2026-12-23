import Database from "better-sqlite3";
const db=new Database("./users.db");

db.pragma("foreign_keys=ON");

db.exec(`CREATE TABLE IF NOT EXISTS users (

    discord TEXT PRIMARY KEY,
    chumHandle TEXT NOT NULL UNIQUE,
    shortHandle NOT NULL,
    color TEXT NOT NULL UNIQUE,
    mood TEXT
)`);

export default db;