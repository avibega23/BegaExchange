import app from "./app";
import {prisma} from "./../prisma/prisma";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await prisma.$connect();

        console.log("Database Connected");

        app.listen(PORT,()=>{
            console.log("Server Running at Port: ", PORT)
        })
    } catch (error) {
        console.log("Failed to start server: ",error);

        await prisma.$disconnect();
        process.exit(1);
    }
}

startServer();