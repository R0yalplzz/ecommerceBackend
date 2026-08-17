import { Router } from "express";
import {
  CreateCartController,
  deleteCartController,
  getCartDetailsController,
  mergeCartController,
  UpdateCartController,
} from "../controller/cartController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
// import authorized from "../middleware/isAuthorized.js";

const cartRoutes = Router();

cartRoutes

  .route("/")

  .post(CreateCartController);

cartRoutes

  .route("/")

  .patch(UpdateCartController);

cartRoutes

  .route("/")

  .delete(deleteCartController);

cartRoutes

  .route("/")

  .get(getCartDetailsController);

cartRoutes

  .route("/merge")

  .post(isAuthenticated, mergeCartController);

export default cartRoutes;
