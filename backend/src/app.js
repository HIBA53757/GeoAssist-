import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.routes.js"
import sectorRoutes from './routes/sector.routes.js'
import siteRoutes from "./routes/site.routes.js"
import interventionRoutes from "./routes/intervention.routes.js"
import technicianRoutes from  "./routes/technicien.routes.js"
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/secteurs",sectorRoutes)
app.use("/api/sites",siteRoutes)
app.use("/api/intervention",interventionRoutes)
app.use("/api/technicien",technicianRoutes)

export default app;