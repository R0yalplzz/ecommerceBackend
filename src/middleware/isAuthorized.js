import { User } from "../schema/model.js";

let authorized = (roles) => {
  return async (req, res, next) => {
    let _id = req._id;
    let result = await User.findById(_id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    let tokenRole = result.role;
    if (roles.includes(tokenRole)) {
      next();
    } else {
      res.status(403).json({
        sucess: false,
        message: "User not authorized",
      });
    }
  };
};
export default authorized;
