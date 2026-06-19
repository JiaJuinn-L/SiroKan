import { Router } from "express";

const tasksRouter = Router();

tasksRouter.get("/", (req, res) => {
  res.json({ message: "List of tasks" });
});

export default tasksRouter;
