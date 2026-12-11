import express from "express"
import { createIntervention ,getInterventions , getNearbyInterventions} from "../controllers/intervention.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/",verifyToken,authorizeRole("client"),createIntervention)
router.get("/",verifyToken,authorizeRole("client"),getInterventions)
router.get("/proches",verifyToken,authorizeRole("technicien"), getNearbyInterventions)
export default router