const mongoose = require("mongoose");
const mailSender = require("../Utils/MailSender");

const OTPSchema = new mongoose.Schema(
{
    email: {
        type: String,
        required: true,
    },
    otp: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300, // 5 minutes
    },
},
{ timestamps: false }
);

// a function => to send emails
async function sendVerificationEmail(email, otp) {
    try {
        const mailResponse = await mailSender(
            email,
            "Verification Email from StudyNotion",
            `
            <div style="font-family: Arial, sans-serif;">
                <h2>Email Verification</h2>
                <p>Your OTP for verification is:</p>
                <h1>${otp}</h1>
                <p>This OTP is valid for <strong>5 minutes</strong>.</p>
            </div>
            `
        );

        console.log("Email sent Successfully: ", mailResponse);
    } catch (error) {
        console.log("Error occurred while sending mails: ", error);
        throw error;
    }
}

// pre-save hook
OTPSchema.pre("save", async function (next) {
    try {
        await sendVerificationEmail(this.email, this.otp);
        next();
    } catch (error) {
        next(error);
    }
});

module.exports = mongoose.model("OTP", OTPSchema);
