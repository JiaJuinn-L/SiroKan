import pool from "../config/db.js";
import { User } from "../models/user.model.js";

export async function findAllUsers() {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
}

export async function findUserById(id: number) {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
}

export async function findUserByEmail(
  email: string,
): Promise<User | undefined> {
  const result = await pool.query<User>(
    "SELECT id, email, password_hash FROM users WHERE email = $1",
    [email],
  );

  return result.rows[0];
}

export async function createUser(email: string, passwordHash: string) {
  await pool.query("INSERT INTO users (email, password_hash) VALUES ($1, $2)", [
    email,
    passwordHash,
  ]);
}
