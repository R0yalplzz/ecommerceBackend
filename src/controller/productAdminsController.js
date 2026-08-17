import expressAsyncHandler from "express-async-handler";
import { Product } from "../schema/model.js";

export const getAllProductsController = expressAsyncHandler(
  async (req, res, next) => {
    const products = await Product.find({});
    res.json(products);
  },
);
