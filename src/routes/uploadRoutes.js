import { Router } from "express";
import { uploadImageController } from "../controller/uploadController.js";
import upload from "../middleware/upload.js";

const uploadRoutes = Router();

uploadRoutes

  .route("/")

  .post(upload.single("image"), uploadImageController);

export default uploadRoutes;
