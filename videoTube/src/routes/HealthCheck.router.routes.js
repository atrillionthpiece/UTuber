import {Router} from "express";
import HealthCheck from "../controller/healthCheck.controller.js";

const router = Router();

router.route("/").get(HealthCheck);

export default router;
