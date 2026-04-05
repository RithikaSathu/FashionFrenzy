const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/userModel");

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/Shoppie")
  .then(async () => {
    const email = "first9@gmail.com";
    const newPassword = "Cloth@123"; // new password
    const role = "admin";

    const user = await User.findOne({ email });

    if (!user) {
      // Create new admin user
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const newUser = await User.create({
        name: "Admin",
        email,
        password: hashedPassword,
        cartData: {},
        role,
      });
      console.log("✅ Admin user created:", newUser.email);
    } else {
      // Update existing user
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
      user.role = role;
      await user.save();
      console.log("✅ Admin password reset & role updated for:", user.email);
    }

    mongoose.disconnect();
  })
  .catch(err => {
    console.error("❌ Error connecting to MongoDB:", err);
  });
