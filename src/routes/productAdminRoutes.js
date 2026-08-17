import { Router } from "express";
import { getAllProductsController } from "../controller/productAdminsController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import authorized from "../middleware/isAuthorized.js";

const productAdminRoutes = Router();

productAdminRoutes

  .route("/")

  .get(isAuthenticated, authorized(["admin"]), getAllProductsController);

export default productAdminRoutes;
