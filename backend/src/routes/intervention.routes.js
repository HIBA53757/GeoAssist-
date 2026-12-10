import express from "express"
import { createIntervention ,getInterventions} from "../controllers/intervention.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/",verifyToken,authorizeRole("client"),createIntervention)
router.get("/",verifyToken,authorizeRole("client","technicien"),getInterventions)
export default router