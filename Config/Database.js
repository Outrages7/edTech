const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database Connected Successfully");
    } catch (error) {
        console.error("Database connection failed");
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
