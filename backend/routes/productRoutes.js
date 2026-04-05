const express = require("express");
const multer = require("multer");
const path = require("path");
const productController = require("./../controllers/productController");
const authMiddleware = require("./../middleware/authMiddleware");
const {CloudinaryStorage} = require("multer-storage-cloudinary");
const cloudinary = require("./../utils/cloudinary")

const router = express.Router();



// image storage engine
const storage = new CloudinaryStorage({
  cloudinary:cloudinary,
  params:{
    folder:"images",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({ storage: storage });

/*router.post(
  "/",
  (req, res, next) => {
    console.log("🔔 Route hit");
    next();
  },
  authMiddleware,
  // upload.single("image"),
  (req, res, next) => {
  upload.single("image")(req, res, function (err) {
    if (err) {
      console.error("❌ Multer upload failed:", err.message);
      return res.status(500).json({ success: false, error: "Multer failed: " + err.message });
    }
    next();
  });
},

  (req, res, next) => {
    console.log("✅ Passed multer");
    console.log("🧾 req.body:", req.body);
    console.log("🖼️ req.file:", req.file);
    next(); // continue to controller
  },
  productController.createProduct
);*/

router.post(
  "/",
  (req, res, next) => {
    console.log("🔔 Route hit");
    next();
  },
  authMiddleware,
  (req, res, next) => {
    upload.single("image")(req, res, function (err) {
      if (err) {
        console.error("❌ Multer upload failed:", err.message);
        return res
          .status(500)
          .json({ success: false, error: "Multer failed: " + err.message });
      }

      console.log("✅ Multer passed");
      console.log("📦 req.file:", req.file);
      console.log("📦 req.body:", req.body);
      next();
    });
  },
  productController.createProduct
);




router.get("/", productController.getAllProducts);
router.post("/", upload.single("image"), productController.createProduct);
// router.post("/",authMiddleware, upload.single("image"),productController.createProduct);
router.delete("/:id", authMiddleware,productController.deleteProduct);
router.get("/newCollections", productController.getNewCollections);
router.get("/popularInWomen", productController.getPopularInWomen);

module.exports = router;