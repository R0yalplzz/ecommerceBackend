import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import {
  createCheckoutController,
  finalizedCheckoutController,
  updateCheckoutController,
} from "../controller/checkoutController.js";

const checkoutRoutes = Router();

checkoutRoutes

  .route("/")

  .post(isAuthenticated, createCheckoutController);

checkoutRoutes

  .route("/:id/pay")

  .patch(isAuthenticated, updateCheckoutController);

checkoutRoutes

  .route("/:id/finalize")

  .post(isAuthenticated, finalizedCheckoutController);

export default checkoutRoutes;
