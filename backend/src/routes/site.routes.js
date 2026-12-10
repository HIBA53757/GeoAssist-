
import express from "express";
import { getSites , createSite ,updateSite } from "../controllers/site.controller.js";
import {verifyToken,authorizeRole} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/",verifyToken,authorizeRole("client"),getSites)
router.post("/", verifyToken, authorizeRole("client"), createSite)
router.patch("/:id", verifyToken, authorizeRole("client"), updateSite)

export default router;
