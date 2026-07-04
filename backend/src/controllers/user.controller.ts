import pool from "../config/dbConn";
import { asyncHandler } from "../utils/asyncHandler";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";
import type { User } from "../types";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

const createAccount = asyncHandler(async (req, res) => {
    const { email, password, name, confirmPassword } = req.body;

    if (
        !email || !password || !name || !confirmPassword ||
        [email, password, name, confirmPassword].some((field) => typeof field !== "string" || field.trim() === "")
    ) {
        throw new Error("All fields are required");
    }
    if (password !== confirmPassword) {
        throw new Error("Password mismatch");
    }

    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length > 0) {
        throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.query<ResultSetHeader>(
        "INSERT INTO users(name,email,password,role) VALUES (?,?,?,?)",
        [name, email, passwordHash, "ADMIN"]
    );

    if (result.affectedRows === 0) {
        throw new Error("Failed to create user");
    }

    // Fetch the newly created user without password
    const [userRows] = await pool.query<RowDataPacket[]>(
        "SELECT id, name, email, role FROM users WHERE email = ?",
        [email]
    );
    const newUserRow = userRows[0];
    if (!newUserRow) {
        throw new Error("Failed to retrieve created user");
    }

    const newUser: Omit<User, "password"> = {
        id: String(newUserRow.id),
        name: newUserRow.name,
        email: newUserRow.email,
        role: newUserRow.role
    };

    return res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser
    });
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (
        !email || !password ||
        [email, password].some((field) => typeof field !== "string" || field.trim() === "")
    ) {
        throw new Error("All fields are required");
    }

    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM users WHERE email = ?", [email]);
    const userRow = rows[0];
    if (!userRow) {
        throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, userRow.password);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }

    const token = generateToken(String(userRow.id), userRow.role);

    // Create user object without password for the response
    const user: Omit<User, "password"> = {
        id: String(userRow.id),
        name: userRow.name,
        email: userRow.email,
        role: userRow.role
    };

    return res.status(200).cookie("accessToken", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict"
    }).json({
        success: true,
        message: "User logged in successfully",
        token,
        user
    });
});

export {
    createAccount,
    loginUser
};
