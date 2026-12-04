
import { Router } from "express";
import dailyVisitRoutes from "./dailyVisit/dailyVisitRoutes";
import followUpCallRoutes from "./followUpCall/followUpCallRoutes";

const router = Router();

router.use("/daily-visits", dailyVisitRoutes);
router.use("/follow-up-calls", followUpCallRoutes);


export default router;