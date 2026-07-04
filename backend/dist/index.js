import dotenv from "dotenv";
dotenv.config();
import app from "./app";
const PORT = process.env.PORT || 6000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map