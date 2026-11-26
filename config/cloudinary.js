import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "momos-melody",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [
      { width: 1914, height: 822, crop: "limit", quality: "auto" },
    ],
  },
});

const bannerStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "momos-melody",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 2000, crop: "limit", quality: "auto:good" }],
  },
});

export const uploadBanner = multer({ storage: bannerStorage });

export const upload = multer({ storage });
export default cloudinary;
