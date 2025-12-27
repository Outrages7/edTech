const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema(
{
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true,
    },
    completedVideos: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubSection",
        }
    ],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
},
{ timestamps: true }
);

module.exports = mongoose.model("Progress", ProgressSchema);
