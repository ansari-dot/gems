import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPathImages = "uploads/images/";
const uploadPathProducts = "uploads/products/";
const uploadPathTestimonials = "uploads/testimonials/";
const uploadPathTeam = "uploads/team/";

[uploadPathImages, uploadPathProducts, uploadPathTestimonials, uploadPathTeam].forEach((p) => {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
});

const mimeTypeMapping = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
  '.tiff': 'image/tiff',
  '.tif': 'image/tiff',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
  '.avif': 'image/avif',
  '.apng': 'image/apng',
  '.jfif': 'image/jpeg',
  '.pjpeg': 'image/jpeg',
  '.pjp': 'image/jpeg'
};

const getNormalizedMimeType = (file) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (mimeTypeMapping[ext]) {
    return mimeTypeMapping[ext];
  }
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    return file.mimetype;
  }
  return 'application/octet-stream';
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (req.originalUrl.includes('/product/') || file.fieldname === "productImage") {
      cb(null, uploadPathProducts);
    } else if (req.originalUrl.includes('/testimonial/')) {
      cb(null, uploadPathTestimonials);
    } else if (req.originalUrl.includes('/team/')) {
      cb(null, uploadPathTeam);
    } else {
      cb(null, uploadPathImages);
    }
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const imageFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif|bmp|tiff|tif|svg|ico|heic|heif|avif|apng|jfif|pjpeg|pjp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const normalizedMimeType = getNormalizedMimeType(file);
  const mimetype = allowedTypes.test(normalizedMimeType) || normalizedMimeType.startsWith('image/');
  const isImageByContent = normalizedMimeType.startsWith('image/');

  if (file.size > 10 * 1024 * 1024) {
    return cb(new Error("File size must be less than 10MB"));
  }

  if (extname || mimetype || isImageByContent) {
    console.log(` File accepted: ${file.originalname} (${normalizedMimeType})`);
    cb(null, true);
  } else {
    cb(new Error(`Only image files are allowed! Supported formats: jpg, jpeg, png, webp, gif, bmp, tiff, svg, ico, heic, heif, avif, apng`));
  }
};

export const upload = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

export const uploadProduct = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});
