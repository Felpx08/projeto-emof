const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');

console.log('📊 Conectado ao SQLite com sucesso!');

module.exports = db;