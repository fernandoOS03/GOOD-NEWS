import multer from "multer";
import {CloudinaryStorage} from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "good_news",
        allowed_formats: ["jpg", "png", "jpeg", "gif", "webp"],
    },
});

export const upload = multer({
    storage: storage,
    limits :{
        fileSize : 1024 * 1024

    }
});

