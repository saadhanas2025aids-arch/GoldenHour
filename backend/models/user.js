
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [3, "Name must contain at least 3 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must contain at least 6 characters"]
    },
    role: {
        type: String,
        enum: ["ADMIN", "DISPATCHER", "HOSPITAL_ADMIN", "HOSPITAL_STAFF", "AMBULANCE_ADMIN", "AMBULANCE_CREW"],
        required: true
    },
    organisationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organisation",
        default: null
    },
    isActive: {
        type: Boolean,
        default: true
    },
    profilePhotoKey: {
        type: String,
        default: null
    }
});

module.exports = mongoose.model("User", userSchema);
