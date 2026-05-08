import { Router, type IRouter } from "express";
import healthRouter from "./health";
import craftsmenRouter from "./craftsmen";
import craftsmenMediaRouter from "./craftsmen_media";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(craftsmenRouter);
router.use(craftsmenMediaRouter);
router.use(storageRouter);

export default router;
