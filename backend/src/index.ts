import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import pool from "./config/dbConn";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        const connection = await pool.getConnection();
        console.log("Connection successfull");
        connection.release()
         app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
    }catch(e){
        console.log("Connect Failed",e)
    }
   
};

startServer();