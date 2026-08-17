import expressAsyncHandler from "express-async-handler";
import { User } from "../schema/model.js";
import { secretKey } from "../config.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendEmail.js";

export const registerUserController = expressAsyncHandler(
  async (req, res, next) => {
    let data = req.body;
    let hashPassword = await bcrypt.hash(data.password, 10);
    data = {
      ...data,
      password: hashPassword,
    };

    let result = await User.create(data);

    let infoObj = {
      _id: result._id,
    };

    let expiryInfo = {
      expiresIn: "5d",
    };

    let token = await jwt.sign(infoObj, secretKey, expiryInfo);

    res.status(201).json({
      sucess: true,
      message: "user created sucessfully",
      data: result,
      token: token,
    });
  },
);

export const loginUserController = expressAsyncHandler(
  async (req, res, next) => {
    let email = req.body.email;
    let password = req.body.password;
    let user = await User.findOne({ email: email }).select("+password");
    if (user) {
      let isValidPassword = await bcrypt.compare(password, user.password);
      if (isValidPassword) {
        let infoObj = {
          _id: user._id,
        };
        let expiryInfo = { expiresIn: "365d" };
        let token = await jwt.sign(infoObj, secretKey, expiryInfo);
        res.status(200).json({
          sucess: true,
          message: "user login sucessfully",
          data: user,
          token: token,
        });
      } else {
        return res.status(401).json({
          success: false,
          message: "Credential does not match",
        });
      }
    } else {
      return res.status(404).json({
        success: false,
        message: "Credential not found",
      });
    }
  },
);
