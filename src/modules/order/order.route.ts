import { Router } from "express";
import { orderController } from "./order.controller";
import auth from "../../middlewares/auth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();

router.post("/", auth(Role.CUSTOMER), orderController.createOrder);

export const orderRoutes = router;
