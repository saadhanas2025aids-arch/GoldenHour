
const express = require("express");
const router = express.Router();

const {
    registerHospital,
    registerAmbulance
} = require("../controller/organisationController");

router.post("/hospital/register", registerHospital);

router.post("/ambulance/register", registerAmbulance);

module.exports = router;
