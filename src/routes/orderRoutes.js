import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import {
  getLoggedInUserOrderController,
  orderDetailsController,
} from "../controller/orderController.js";

const orderRoutes = Router();

orderRoutes

  .route("/my-orders")

  .get(isAuthenticated, getLoggedInUserOrderController);

orderRoutes

  .route("/:id")

  .get(isAuthenticated, orderDetailsController);

export default orderRoutes;
