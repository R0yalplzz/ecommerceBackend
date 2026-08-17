import { model } from "mongoose";
import productSchema from "./productSchema.js";
import userSchema from "./userSchema.js";
import cartSchema from "./cartSchema.js";
import checkoutSchema from "./checkoutSchema.js";
import orderSchema from "./orderSchema.js";
import subscriberSchema from "./subscriberSchema.js";

export const User = model("User", userSchema);
export const Product = model("Product", productSchema);
export const Cart = model("Cart", cartSchema);
export const Checkout = model("Checkout", checkoutSchema);
export const Order = model("Order", orderSchema);
export const Subscriber = model("Subscriber", subscriberSchema);
