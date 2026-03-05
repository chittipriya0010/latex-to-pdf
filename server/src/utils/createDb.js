const mysql = require('mysql2/promise');
require('dotenv').config();

async function createDb() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASS
        });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`✅ Database ${process.env.DB_NAME} created or already exists.`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Failed to create database:', error.message);
        process.exit(1);
    }
}

createDb();
