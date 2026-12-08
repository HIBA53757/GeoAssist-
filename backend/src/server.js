import app from "./app.js"
import connectDB from "./config/db.js";
import dotenv from "dotenv"
dotenv.config();

const PORT = process.env.PORT
const startServer = async()=>{
    await connectDB()

    app.listen(PORT, ()=>{
        console.log(`server runnig on prot ${PORT}`)
    })
}
 startServer()