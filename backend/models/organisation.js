
const mongoose = require("mongoose");

const organisationSchema = new mongoose.Schema({
    organisationName: {
        type: String,
        required: true
    },
    organisationType: {
        type: String,
        enum: ["HOSPITAL", "AMBULANCE"],
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ["PENDING", "APPROVED", "REJECTED"],
        default: "PENDING"
    }
});

module.exports = mongoose.model("Organisation", organisationSchema);
