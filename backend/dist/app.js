import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.get("/", (_, res) => {
    res.json({
        success: true,
        message: "Employee Task Management API"
    });
});
export default app;
//# sourceMappingURL=app.js.map