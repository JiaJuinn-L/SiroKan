// controllers/user.controller.ts
import { Request, Response } from "express";
import { findAllUsers } from "../services/user.service.js";

export async function getAllUsers(req: Request, res: Response) {
  const users = await findAllUsers();
  res.json(users);
}
