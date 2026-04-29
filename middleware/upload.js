const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require('../config/cloudinary');
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let folder = "employees/others";

    if (file.mimetype.startsWith("image")) folder = "employees/images";
    else if (file.mimetype.startsWith("video")) folder = "employees/videos";
    else if (file.mimetype === "application/pdf") folder = "employees/pdfs";
    else if (file.mimetype.startsWith("audio")) folder = "employees/audio";

    return {
      folder,
      resource_type: "auto"
    };
  }
});

module.exports = multer({ storage });