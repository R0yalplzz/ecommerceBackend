import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/isAuthorized.js";
import {
  deleteOrderController,
  getAllOrdersController,
  updateOrdersController,
} from "../controller/adminOrderController.js";

const adminOrderRoutes = Router();

adminOrderRoutes

  .route("/")

  .get(isAuthenticated, authorized(["admin"]), getAllOrdersController);

adminOrderRoutes

  .route("/:id")

  .patch(isAuthenticated, authorized(["admin"]), updateOrdersController);

adminOrderRoutes

  .route("/:id")

  .delete(isAuthenticated, authorized(["admin"]), deleteOrderController);

export default adminOrderRoutes;
