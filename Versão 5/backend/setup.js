// setup.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('artigos.db');

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS artigos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            descricao TEXT,
            pdf_url TEXT NOT NULL,
            data_publicacao TEXT DEFAULT CURRENT_TIMESTAMP,
            slug TEXT UNIQUE NOT NULL
        )
    `);

    console.log("Tabela 'artigos' criada com sucesso.");
});

db.close();
