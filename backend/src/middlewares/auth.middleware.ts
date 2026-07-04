import pool from "../config/dbConn";
import { verifyToken } from "../utils/jwt";
import type { Request, Response, NextFunction } from "express";

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            throw new Error("Unauthorized");
        }
        const decodedToken = verifyToken(token);
        const user = pool.query("SELECT * from users WHERE id = ?", [decodedToken.id])
        req.user = user;
        next();
    } catch (e) {
        console.log(e);
        res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }
}

export default authMiddleware;