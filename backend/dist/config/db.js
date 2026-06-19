import pkg from "pg";
const { Pool } = pkg;
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "express_db",
    password: "postgres123", // your password
    port: 5432,
});
export default pool;
