
import { Router } from "express";
const router: Router = Router();
import * as controller from "../controllers/user.controller"
import * as authMiddlewares from "../middlewares/auth.middlewares";

router.post("/register", controller.register);
router.post("/login", controller.login);

router.get("/detail", authMiddlewares.requireAuth, controller.detail);


export const userRouter: Router = router;