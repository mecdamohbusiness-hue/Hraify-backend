import { Router, type IRouter } from "express";
import healthRouter from "./health";
import craftsmenRouter from "./craftsmen";
import craftsmenMediaRouter from "./craftsmen_media";
import ratingsRouter from "./ratings";
import storageRouter from "./storage";
import privacyRouter from "./privacy";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(craftsmenRouter);
router.use(craftsmenMediaRouter);
router.use(ratingsRouter);
router.use(storageRouter);
router.use(privacyRouter);
router.use(adminRouter);

export default router;
