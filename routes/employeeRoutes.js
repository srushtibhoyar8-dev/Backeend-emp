const express = require("express");
const router = express.Router();

// Middleware jahan Cloudinary aur Multer setup hai
const upload = require("../middleware/upload");

const {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

// FIX: "file" ko badal kar "image" kiya gaya hai taaki controller se match ho sake
router.post("/", upload.single("image"), addEmployee);
router.get("/", getEmployees);
router.put("/:id", upload.single("image"), updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;