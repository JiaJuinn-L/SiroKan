import pool from "../config/db.js";
export async function findAllUsers() {
    const result = await pool.query("SELECT * FROM users");
    return result.rows;
}
export async function findUserById(id) {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0];
}
export async function findUserByEmail(email) {
    const result = await pool.query("SELECT id, email, password_hash FROM users WHERE email = $1", [email]);
    return result.rows[0];
}
export async function createUser(email, passwordHash) {
    await pool.query("INSERT INTO users (email, password_hash) VALUES ($1, $2)", [
        email,
        passwordHash,
    ]);
}
