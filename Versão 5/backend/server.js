// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const db = new sqlite3.Database("artigos.db");

app.use(cors());

// Rota para listar artigos
app.get("/api/artigos", (req, res) => {
    db.all("SELECT * FROM artigos ORDER BY data_publicacao DESC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
