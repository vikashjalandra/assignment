import type { JwtPayload } from "jsonwebtoken";

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    password: string
}

declare module 'express-serve-static-core' {
    interface Request {
        user?: string | JwtPayload;
    }
}