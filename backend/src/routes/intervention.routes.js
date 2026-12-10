import express from "express"
import { createIntervention } from "../controllers/intervention.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/",verifyToken,authorizeRole("client"),createIntervention)

export default router