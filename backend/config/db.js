const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      dbName: "student-attendance-system",
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);

    // Fail fast so the developer knows the DB is unreachable,
    // instead of silently keeping the server running with no DB.
    process.exit(1);
  }
};

module.exports = connectDB;
