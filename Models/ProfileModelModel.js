const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema(
{
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
    },
    dateOfBirth: {
        type: Date,
    },
    about: {
        type: String,
        trim: true,
    },
    contactNumber: {
        type: String,
        required: true,
    },
},
{ timestamps: true }
);

module.exports = mongoose.model("Profile", ProfileSchema);
