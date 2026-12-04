
import { Router } from "express";
import dailyVisitRoutes from "./dailyVisit/dailyVisitRoutes.js";

const router = Router();

router.use("/daily-visits", dailyVisitRoutes);

export default router;