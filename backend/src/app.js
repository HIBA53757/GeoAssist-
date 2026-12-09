import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.routes.js"
import sectorRoutes from './routes/sector.routes.js'
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/secteurs",sectorRoutes)

export default app;