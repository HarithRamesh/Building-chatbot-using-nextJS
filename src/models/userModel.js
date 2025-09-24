import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        minlength: 10,
    },
    password: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    forgotPasswordToken : String,
    forgotPasswordExpiry : Date,
    verifyToken: String,
    verifyTokenExpiry: Date,
    isVerified: {
        type: Boolean,
        default: false,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    }
})
const User = mongoose.models.users || mongoose.model("users", userSchema);
export default User;