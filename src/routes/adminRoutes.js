import { Router } from "express";
import {
  createUsersController,
  deleteUserController,
  getAllUsersController,
  updateUsersController,
} from "../controller/adminController.js";
import authorized from "../middleware/isAuthorized.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const adminRoutes = Router();

adminRoutes

  .route("/")

  .get(isAuthenticated, authorized(["admin"]), getAllUsersController);

adminRoutes

  .route("/")

  .post(isAuthenticated, authorized(["admin"]), createUsersController);

adminRoutes

  .route("/:id")

  .patch(isAuthenticated, authorized(["admin"]), updateUsersController);

adminRoutes

  .route("/:id")

  .delete(isAuthenticated, authorized(["admin"]), deleteUserController);
export default adminRoutes;
