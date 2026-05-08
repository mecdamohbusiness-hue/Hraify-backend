import { Router, type IRouter } from "express";
import healthRouter from "./health";
import craftsmenRouter from "./craftsmen";

const router: IRouter = Router();

router.use(healthRouter);
router.use(craftsmenRouter);

export default router;
