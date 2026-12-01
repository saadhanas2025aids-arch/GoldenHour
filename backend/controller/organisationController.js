
const Organisation = require("../models/organisation");

const saveOrganisation = async (req, res, organisationType) => {
    try {
        const { organisationName, email } = req.body;

        const existingOrganisation = await Organisation.findOne({ email });

        if (existingOrganisation) {
            return res.status(400).json({
                success: false,
                message: "Organisation already registered"
            });
        }

        const data = new Organisation({
            organisationName,
            email,
            organisationType,
            status: "PENDING"
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Organisation registration submitted successfully",
            data: {
                organisationName: data.organisationName,
                email: data.email,
                organisationType: data.organisationType,
                status: data.status
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Organisation registration is failed"
        });
    }
};

const registerHospital = (req, res) => {
    saveOrganisation(req, res, "HOSPITAL");
};

const registerAmbulance = (req, res) => {
    saveOrganisation(req, res, "AMBULANCE");
};

module.exports = { registerHospital, registerAmbulance };
