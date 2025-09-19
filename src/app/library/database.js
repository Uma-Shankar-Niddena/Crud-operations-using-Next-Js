import Database from "better-sqlite3";

const db= new Database('contacts.db');
db.prepare(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phonenumber INTEGER,
    country TEXT
  )
`).run();

    
 


    console.log("Database connected successfully");
export default db;