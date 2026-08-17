import mongoose from "mongoose";
import dotenv from "dotenv";
import connectToMongoDb from "./src/connectToDB/connectToMongoDb.js";
import { dbURL } from "./src/config.js";
import { Cart, Product, User } from "./src/schema/model.js";
import products from "./data/products.js";

dotenv.config();

mongoose.connect(dbURL);

const seedData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });

    const userID = createdUser._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: userID };
    });

    await Product.insertMany(sampleProducts);
    console.log("Product data seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding the data:", error);
    process.exit(1);
  }
};

seedData();
