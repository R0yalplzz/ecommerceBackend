import { Router } from "express";
import { newsLetterController } from "../controller/subscribeController.js";

const subscriberRoutes = Router();

subscriberRoutes

  .route("/")

  .post(newsLetterController);

export default subscriberRoutes;
