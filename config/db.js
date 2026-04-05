import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Database connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

// const connectDB = async () => {
//   try {
//     mongoose.connection.on("connected", () => console.log("MongoDB connected successfully"));

//     await mongoose.connect(process.env.MONGODB_URI);
//   } catch (error) {
//     console.log("Database connection failed:", error.message);
//   }
// };
export default connectDB;
