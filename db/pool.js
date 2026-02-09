
const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "inventory_db",
    password: "Aliho@16396",
    port: 5432
});

module.exports = pool;