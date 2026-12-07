
const express = require("express");
const router = express.Router();

const {
    registerHospital,
    registerAmbulance,getOrganisationStats,getPendingOrganisations,updateOrganisationStatus
} = require("../controller/organisationController");

router.post("/hospital/register", registerHospital);

router.post("/ambulance/register", registerAmbulance);

router.get("/stats", getOrganisationStats);

router.get("/pending", getPendingOrganisations);

router.patch("/:id/status", updateOrganisationStatus);

module.exports = router;
