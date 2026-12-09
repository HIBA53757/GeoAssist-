import express from "express"
import {getSectors}from "../controllers/sector.controller.js"
import { verifyToken , authorizeRole } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.get("/",verifyToken,authorizeRole("client"),getSectors)

export default router