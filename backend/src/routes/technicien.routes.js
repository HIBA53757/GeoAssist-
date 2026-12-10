import express from "express"
import {updateMyPosition ,updateMyAvailability} from "../controllers/technicien.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.patch("/me/position",verifyToken,authorizeRole("technicien"),updateMyPosition)
router.patch("/me/disponibilite",verifyToken,authorizeRole("technicien"),updateMyAvailability)

export default router