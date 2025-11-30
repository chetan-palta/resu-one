
import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    // Log the error for debugging
    console.error(`[Error] ${req.method} ${req.path}:`, err);

    // In development, send stack trace
    if (process.env.NODE_ENV === "development") {
        return res.status(status).json({
            error: message,
            stack: err.stack
        });
    }

    // In production, send generic message for 500s
    if (status === 500) {
        return res.status(500).json({ error: "Internal Server Error" });
    }

    return res.status(status).json({ error: message });
}
