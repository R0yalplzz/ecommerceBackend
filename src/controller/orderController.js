import expressAsyncHandler from "express-async-handler";
import { Order } from "../schema/model.js";

export const getLoggedInUserOrderController = expressAsyncHandler(
  async (req, res, next) => {
    const orders = await Order.find({ user: req._id }).sort({ createdAt: -1 });
    res.json(orders);
  },
);

export const orderDetailsController = expressAsyncHandler(
  async (req, res, next) => {
    const orders = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (!orders) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(orders);
  },
);
