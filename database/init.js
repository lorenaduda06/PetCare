import pool from "../config/database.js";

async function createClientsTable() {
    const query = `
        CREATE TABLE IF NOT EXISTS clients(
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        phone VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    await pool.query(query);

    console.log("Tabela clients criada.");
}

async function createPetsTable() {
    const query = `
        CREATE TABLE IF NOT EXISTS pets(
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            name VARCHAR(100) NOT NULL,
            species VARCHAR(50) NOT NULL,
            breed VARCHAR(80),
            birth_date DATE,
            client_id UUID NOT NULL REFERENCES clients(id),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    await pool.query(query);

    console.log("Tabela de pets criada.");
}

async function initDataBase() {
    await createClientsTable();
    await createPetsTable();
}

export default initDataBase;