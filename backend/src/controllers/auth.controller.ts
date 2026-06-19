// controllers/auth.controller.ts
import bcrypt from "bcrypt";
import type { Request, Response } from "express";

declare module "express-session" {
  interface SessionData {
    userId: number;
    visited: boolean;
  }
}

import { createUser, findUserByEmail } from "../services/user.service.js";

export async function register(req: Request, res: Response) {
  const { email, password } = req.body;

  // 1. Validate input
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  // 2. Check if user exists
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  // 3. Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // 4. Save user
  await createUser(email, passwordHash);

  res.status(201).json({
    message: "User registered",
    email,
  });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // ✅ CREATE SESSION HERE
  req.session.userId = user.id;
  req.session.visited = true;
  console.log("Session created for user ID:", req.session.id);
  console.log("Session data:", req.session);
  console.log("Session userId:", req.session.userId);
  console.log("Session visited:", req.session.visited);

  res.json({
    message: "Login successful",
  });
}
