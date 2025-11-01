// TODO: Implement authentication using drizzle orm itself
// TODO: Add a table in drizzle orm to store authenticated users (name, email, hashPassword)
// TODO: Add the zustand package for global variables and save the users info in the global variables and add a global functions too (signup, login, logout).
// TODO: Do something to res, add a jwt token or save the token in localStorage, console.log("user is logged in", res.data)
import express from "express";
import authRouter from "./routes/auth.route";
import { logMiddleware } from "./middleware/protectRoute";
import cookieParser from "cookie-parser";
const app = express();
const PORT = process.env.PORT || 4000;

app.use(logMiddleware);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth/", authRouter);

app.listen(PORT, function () {
  console.log(`Server started at http://localhost:${PORT}`);
});
