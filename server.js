import cors from "cors";
import express, { json } from "express";
import { port } from "./src/config.js";
import connectToMongoDb from "./src/connectToDB/connectToMongoDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";
import checkoutRoutes from "./src/routes/checkoutRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import uploadRoutes from "./src/routes/uploadRoutes.js";
import subscriberRoutes from "./src/routes/subscriberRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import productAdminRoutes from "./src/routes/productAdminRoutes.js";
import adminOrderRoutes from "./src/routes/adminOrderRoutes.js";

const app = express();
app.use(cors());
app.use(json());

app.get("/", (req, res) => {
  res.send("WELCOME TO RABBIT API!");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/subscriber", subscriberRoutes);

//Admin routes
app.use("/api/admin/users", adminRoutes);
app.use("/api/admin/products", productAdminRoutes);
app.use("/api/admin/orders", adminOrderRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  connectToMongoDb();
});
