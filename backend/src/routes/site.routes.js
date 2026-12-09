
import express from "express";
import { getSites } from "../controllers/site.controller.js";
import {verifyToken,authorizeRole} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/",verifyToken,authorizeRole("client"),getSites
);

export default router;
