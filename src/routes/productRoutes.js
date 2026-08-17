import { Router } from "express";
import {
  AddProductController,
  deleteProductController,
  getProductController,
  updateProductController,
  getSpecificProductController,
  getSimilarProductController,
  bestSellerProductController,
  newArrivalsProductController,
} from "../controller/productController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/isAuthorized.js";

const productRoutes = Router();

productRoutes

  .route("/add-product")

  .post(isAuthenticated, authorized(["admin"]), AddProductController);

productRoutes

  .route("/best-seller")

  .get(bestSellerProductController);

productRoutes

  .route("/new-arrivals")

  .get(newArrivalsProductController);

productRoutes

  .route("/similar/:id")

  .get(getSimilarProductController);

productRoutes

  .route("/")

  .get(getProductController);

productRoutes

  .route("/:id")

  .patch(isAuthenticated, authorized(["admin"]), updateProductController);

productRoutes

  .route("/:id")

  .delete(isAuthenticated, authorized(["admin"]), deleteProductController);

productRoutes

  .route("/:id")

  .get(getSpecificProductController);

export default productRoutes;
