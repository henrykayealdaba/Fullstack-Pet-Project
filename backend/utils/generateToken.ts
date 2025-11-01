import jwt from "jsonwebtoken";

export interface CookieOptions {
  maxAge?: number;
  httpOnly?: boolean;
  sameSite?: boolean | "lax" | "strict" | "none";
  secure?: boolean;
}

export interface ResponseWithCookie {
  cookie(name: string, value: string, options?: CookieOptions): this;
}

export const generateTokenAndSetCookie = (
  userId: string,
  res: ResponseWithCookie
): string => {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET)
    throw new Error("Missing JWT Secret in environment variables");
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "10m" });

  res.cookie("jwt-petproject", token, {
    maxAge: 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "development",
  });

  return token;
};
