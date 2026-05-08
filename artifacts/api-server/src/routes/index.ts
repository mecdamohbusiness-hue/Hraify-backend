import { Router, type IRouter } from "express";
import healthRouter from "./health";
import craftsmenRouter from "./craftsmen";
import craftsmenMediaRouter from "./craftsmen_media";
import ratingsRouter from "./ratings";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(craftsmenRouter);
router.use(craftsmenMediaRouter);
router.use(ratingsRouter);
router.use(storageRouter);

export default router;
