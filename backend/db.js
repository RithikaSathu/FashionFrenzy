/*const mongoose = require("mongoose");

const connectDB = async()=>{
    await mongoose.connect(process.env.MONGODB_URI).then(()=>{
       console.log('DB connected');
    }).catch(err=>console.log(err));
}

module.exports=connectDB;*/

const mongoose = require("mongoose");

const connectDB = async () => {
  console.log("Mongo URI:", process.env.MONGODB_URI); // 👈 add this line

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected!");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
