import expressAsyncHandler from "express-async-handler";
import { User } from "../schema/model.js";

export const getAllUsersController = expressAsyncHandler(
  async (req, res, next) => {
    const users = await User.find({});
    res.json(users);
  },
);

export const createUsersController = expressAsyncHandler(
  async (req, res, next) => {
    const { name, email, password, role } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    user = new User({
      name,
      email,
      password,
      role: role || "customer",
    });

    await user.save();
    res.status(201).json({
      message: "User created successfully",
      user,
    });
  },
);

export const updateUsersController = expressAsyncHandler(
  async (req, res, next) => {
    const user = await User.findById(req.params.id);
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      user.role = req.body.role || user.role;
    }
    const updatedUser = await user.save();
    res.json({
      message: "User updated successfully",
      user: updatedUser,
    });
  },
);

export const deleteUserController = expressAsyncHandler(
  async (req, res, next) => {
    const user = await User.findById(req.params.id);
    if (user) {
      await user.deleteOne();
      res.json({ message: "User deleted successfully" });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  },
);
