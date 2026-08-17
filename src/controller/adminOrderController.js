import expressAsyncHandler from "express-async-handler";
import { Order } from "../schema/model.js";

export const getAllOrdersController = expressAsyncHandler(
  async (req, res, next) => {
    const orders = await Order.find({}).populate("user", "name email");
    res.json(orders);
  },
);

export const updateOrdersController = expressAsyncHandler(
  async (req, res, next) => {
    const order = await Order.findById(req.params.id).populate("user", "name");
    if (order) {
      order.status = req.body.status || order.status;
      order.isdelivered =
        req.body.status === "Delivered" ? true : order.isdelivered;
      order.deliveredAt =
        req.body.status === "Delivered" ? Date.now() : order.deliveredAt;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({
        message: "Order not found",
      });
    }
  },
);

export const deleteOrderController = expressAsyncHandler(
  async (req, res, next) => {
    const order = await Order.findById(req.params.id);
    if (order) {
      await order.deleteOne();
      res.json({
        message: "Order removed",
      });
    } else {
      res.status(404).json({
        message: "Order not found",
      });
    }
  },
);
