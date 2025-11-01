import express from "express";
import type { Request, Response } from "express";
import { db } from "../db/db";
import { users } from "../db/drizzle/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { generateTokenAndSetCookie } from "../utils/generateToken";

const JWT_SECRET = process.env.JWT_SECRET;

const app = express();

export async function signup(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const inserted = await db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
      })
      .returning();

    const newUser = Array.isArray(inserted) ? inserted[0] : inserted;

    if (!newUser) {
      return res
        .status(500)
        .json({ success: false, message: "Failed to create user" });
    }

    generateTokenAndSetCookie(newUser.id, res);

    res.status(201).json({ success: true, user: { ...newUser, password: "" } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export function login(req: Request, res: Response) {
  res.send("Hello login");
}

export function logout(req: Request, res: Response) {
  res.send("Hello logout");
}
