import express from "express"
import {updateMyPosition} from "../controllers/technicien.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.patch("/me/position",verifyToken,authorizeRole("technicien"),updateMyPosition)

export default router