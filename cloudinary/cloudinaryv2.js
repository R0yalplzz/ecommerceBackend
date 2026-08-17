import cloudinary from "cloudinary";
import fs from "fs/promises";

export const uploadOnCloudinary = async(localFilePath, folder = "uploads")=>{
    if(!localFilePath) throw new Error("localFilePath is required");
    try {
        const uploadResult= await cloudinary.uploader.upload(localFilePath,{
            folder,
            resource_type:"image"
        });
        await fs.unlink(localFilePath);
        return{
            url: uploadResult.secure_url,
            public_id:uploadResult.public_id,
        }
        
    } catch (error) {
        console.error("Cloudinary upload error:", error);

    // Delete the local file even if Cloudinary upload fails
    try {
      await fs.unlink(localFilePath);
    } catch (unlinkError) {
      console.error("Failed to delete local file:", unlinkError);
    }

    throw error;
        
    }
};
