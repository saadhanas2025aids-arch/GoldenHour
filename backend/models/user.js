
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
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
    }
});

module.exports = mongoose.model("User", userSchema);
