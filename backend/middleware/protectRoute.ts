import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { db } from "../db/db";
import { users } from "../db/drizzle/schema";
import { eq } from "drizzle-orm";
import type { JwtPayload } from "jsonwebtoken";

export function logMiddleware(req: Request, res: Response, next: NextFunction) {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
}

export async function protectRoute(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.cookies["jwt-petproject"];
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized - No Token Provided" });
    }

    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      throw new Error("Missing JWT Secret in Environment Variable");
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    if (!decoded) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized - Invalid Token" });
    }

    const userId = (decoded as JwtPayload).userId;
    const user = await db.select().from(users).where(eq(users.id, userId));

    req.user = user;

    next();
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error in protectRoute middleware", error.message);
    } else {
      console.error("Error in protectRoute middleware", String(error));
    }
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
}
