// routes/auth.routes.ts
import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
const authRouter = Router();
authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: "Logout failed" });
        }
        res.clearCookie("connect.sid");
        res.json({ message: "Logged out successfully" });
        console.log("Session destroyed for user ID:", req.session?.userId);
    });
});
export default authRouter;
