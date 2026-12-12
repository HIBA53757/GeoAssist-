import express from "express"
import { createIntervention ,getInterventions , getNearbyInterventions,claimIntervention , updateInterventionStatus ,getInterventionById} from "../controllers/intervention.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/",verifyToken,authorizeRole("client"),createIntervention)
router.get("/",verifyToken,authorizeRole("client"),getInterventions)
router.get("/proches",verifyToken,authorizeRole("technicien"), getNearbyInterventions)
router.patch("/:id/prise-en-charge",verifyToken,authorizeRole("technicien"),claimIntervention)
router.patch("/:id/status",verifyToken,authorizeRole("technicien"),updateInterventionStatus)
router.get("/:id",verifyToken,getInterventionById)
export default router