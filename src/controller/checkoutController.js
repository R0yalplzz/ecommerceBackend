import expressAsyncHandler from "express-async-handler";
import { Cart, Checkout, Order } from "../schema/model.js";

export const createCheckoutController = expressAsyncHandler(
  async (req, res, next) => {
    const { checkoutItems, shippingAddress, paymentMethod, totalPrice } =
      req.body;

    if (!checkoutItems || checkoutItems.length === 0) {
      return res.status(400).json({
        message: "no items in checkout",
      });
    }
    const newCheckout = await Checkout.create({
      user: req._id,
      checkoutItems: checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentStatus: "Pending",
      isPaid: false,
    });
    res.status(201).json(newCheckout);
  },
);

export const updateCheckoutController = expressAsyncHandler(
  async (req, res, next) => {
    const { paymentStatus, paymentDetails } = req.body;
    const checkout = await Checkout.findById(req.params.id);
    if (!checkout) {
      return res.status(404).json({
        message: "Checkout not found",
      });
    }
    if (paymentStatus === "paid") {
      checkout.isPaid = true;
      checkout.paymentStatus = paymentStatus;
      checkout.paymentDetails = paymentDetails;
      checkout.paidAt = Date.now();
      await checkout.save();

      res.status(200).json(checkout);
    } else {
      res.status(400).json({
        message: "Invalid Payment Status",
      });
    }
  },
);

export const finalizedCheckoutController = expressAsyncHandler(
  async (req, res, next) => {
    const checkout = await Checkout.findById(req.params.id);
    if (!checkout) {
      return res.status(404).json({
        message: "Checkout not found",
      });
    }
    if (checkout.isPaid && !checkout.isFinalized) {
      const finalOrder = await Order.create({
        user: checkout.user,
        orderItems: checkout.checkoutItems,
        shippingAddress: checkout.shippingAddress,
        paymentMethod: checkout.paymentMethod,
        totalPrice: checkout.totalPrice,
        isPaid: true,
        paidAt: checkout.paidAt,
        isDelivered: false,
        paymentStatus: "Paid",
        paymentDetails: checkout.paymentDetails,
      });

      checkout.isFinalized = true;
      checkout.finalizedAt = Date.now();
      await checkout.save();

      await Cart.findOneAndDelete({ user: checkout.user });
      res.status(201).json(finalOrder);
    } else if (checkout.isFinalized) {
      res.status(400).json({
        message: "Checkout already finalized",
      });
    } else {
      res.status(400).json({
        message: "Checkout is not paid",
      });
    }
  },
);
