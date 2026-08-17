import expressAsyncHandler from "express-async-handler";
import cloudinary from "../../cloudinary/cloudinary.js";
import streamifier from "streamifier";

export const uploadImageController = expressAsyncHandler(
  async (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        message: "No file Uploaded",
      });
    }
    const streamUpload = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream((error, result) => {
          if (result) {
            resolve(result);
          } else {
            reject(error);
          }
        });

        streamifier.createReadStream(fileBuffer).pipe(stream);
      });
    };
    const result = await streamUpload(req.file.buffer);
    res.json({ imageUrl: result.secure_url });
  },
);
