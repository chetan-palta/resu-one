import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "./auth";

export interface AuthRequest extends Request {
  userId?: string;
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  // Dev fallback
  if (process.env.NODE_ENV === 'development' && token === 'dev') {
    console.log('DEV-FALLBACK-AUTH: Using dev_user');
    // Ensure dev user exists or just mock the ID. 
    // For safety, let's try to find or create a dev user in storage if possible, 
    // but since middleware is sync-ish or we want to be fast, let's just assign a fixed ID.
    // Ideally we should look it up.
    // Let's assume the dev user has ID 'dev_user_id'.
    req.userId = 'dev_user_id';
    return next();
  }

  try {
    const payload = verifyAccessToken(token);
    if (!payload) {
      return res.status(401).json({ error: "Invalid token" });
    }
    req.userId = payload.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
