import "dotenv/config";
import express from "express";
import pool from "./config/database.js";

const server = express();
server.use(express.json());

server.get("/clients", (req, res) => {
    res.status(200).json({ message: "API funcionando." });
});

const port = process.env.PORT || 3000;

async function startServer() {
    try {
        await pool.query("SELECT 1");
        console.log("Conexão com o PostgreSQL funcionando.");

        server.listen(port, () => {
            console.log(`Servidor rodando a porta ${port}`);
        });
    }
    catch(error) {
        console.error("Falha ao conectar ao PostgreSQL.");
        process.exit(1);
    }
}

startServer();

server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}.`);
});