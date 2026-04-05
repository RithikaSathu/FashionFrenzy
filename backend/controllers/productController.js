const Product = require("./../models/productModel");
const fs = require("fs");
require("dotenv").config({ path: "./config.env" });
const cloudinary = require('./../utils/cloudinary');

const backend_url = process.env.BACKEND_URL;

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// const Product = require("./../models/productModel");

exports.createProduct = async (req, res) => {
  try {
    console.log("🔥 Hit createProduct controller");

    const products = await Product.find({});
    const length = products.length;
    let id = 1;
    if (length > 0) id = products[length - 1].id + 1;

    console.log("🧾 Body:", req.body);
    console.log("🖼️ File:", req.file);

    const { name, category, new_price, old_price } = req.body;

    if (!name || !category || !new_price || !old_price) {
      console.log("❌ Missing fields");
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    if (!req.file || !req.file.path) {
      console.log("❌ Image not received");
      return res.status(400).json({ success: false, error: "Image upload failed" });
    }

    const newProduct = {
      id,
      name,
      image: req.file.path,
      category,
      new_price: parseFloat(new_price),
      old_price: parseFloat(old_price),
    };

    console.log("📦 Product to insert:", newProduct);

    const product = await Product.create(newProduct);

    console.log("✅ Product saved:", product);
    res.status(200).json(product);
    
  } catch (err) {
    console.error("❌ Final error caught in catch block");
    console.error("❌ Error message:", err.message);
    console.error("❌ Stack trace:", err.stack);
    res.status(500).json({ success: false, error: err.message });
  }
};




exports.deleteProduct = async (req, res, next) => {
  const { id } = req.params;
  try {
    const product = await Product.findOne({ id });
    // Delete the image from Cloudinary 
    const imageId = product.image.split('/').pop().split('.')[0]; 
    await cloudinary.uploader.destroy(imageId);
    await Product.findOneAndDelete({ id });
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

exports.getNewCollections = async (req, res, next) => {
  try {
    const products = await Product.find({});
    const newCollection = products.slice(-8);
    res.status(200).json(newCollection);
  } catch (err) {
    next(err);
  }
};

exports.getPopularInWomen = async (req, res, next) => {
  try {
    const products = await Product.find({ category: "women" });
    const popularInWomen = products.slice(0, 4);
    res.status(200).json(popularInWomen);
  } catch (err) {
    next(err);
  }
};


