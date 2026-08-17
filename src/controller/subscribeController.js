import expressAsyncHandler from "express-async-handler";
import { Subscriber } from "../schema/model.js";

export const newsLetterController = expressAsyncHandler(
  async (req, res, next) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    let subscriber = await Subscriber.findOne({ email });
    if (subscriber) {
      return res.status(400).json({ message: "Email is already subscribed" });
    }
    subscriber = new Subscriber({ email });
    await subscriber.save();
    res
      .status(201)
      .json({ message: "Successfully subscribed to the newsletter!" });
  },
);
