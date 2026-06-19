import express, { Application } from "express";
import session from "express-session";
import tasksRouter from "./routes/tasks.routes.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";

const app: Application = express();

// Middleware to parse JSON bodies
app.use(express.json());

app.use(
  session({
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: false, // true in production (HTTPS)
      maxAge: 1000 * 60 * 60,
    }, // 1 hour }, // Set to true in production with HTTPS
  }),
);
app.use("/api/tasks", tasksRouter);
app.use("/api/users", userRouter);
app.use("/auth", authRouter);
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
