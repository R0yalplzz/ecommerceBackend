import mongoose from "mongoose";
import { dbURL } from "../config.js";

const connectToMongoDb = async () => {
  try {
    await mongoose.connect(dbURL);
    console.log("application connected to database sucessfully.");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};
export default connectToMongoDb;
