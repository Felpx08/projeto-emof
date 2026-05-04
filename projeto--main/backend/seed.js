const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const db = new sqlite3.Database('database.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS ordens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    produto TEXT NOT NULL,
    quantidade INTEGER NOT NULL,
    prazo TEXT NOT NULL,
    status TEXT DEFAULT 'Aguardando Produção',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync('123456', salt);

  db.run(`INSERT OR IGNORE INTO users (email, password, role) VALUES 
    ('admin@metaltech.com', ?, 'admin'),
    ('lider@metaltech.com', ?, 'lider')`, [hash, hash]);

  console.log('✅ Banco SQLite criado e usuários iniciais inseridos!');
  console.log('   Admin: admin@metaltech.com / 123456');
  console.log('   Líder: lider@metaltech.com / 123456');
});

db.close();