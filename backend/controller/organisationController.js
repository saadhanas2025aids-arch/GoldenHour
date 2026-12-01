
const Organisation = require("../models/organisation");

const saveOrganisation = async(req, res, organisationType)=>{
    try{
        const {organisationName,email} = req.body;

        const existingOrganisation = await Organisation.findOne({email});

        console.log(existingOrganisation);

        if(existingOrganisation){
            return res.status(409).json({
                success: false,
                message: "Organisation already registered",
                data: email
            });
        }

        const data = new Organisation({
            organisationName,
            email,
            organisationType,
            status: "PENDING"
        });

        console.log(data);

        await data.save();

        res.status(201).json({
            success: true,
            message: "Organisation registration submitted successfully",
            data: data
        });

    }catch(error){

        if(error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                data: error.message
            });
        }

        if(error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Organisation registration failed",
            data: error.message
        });
    }
};


const registerHospital = (req,res)=>{
    saveOrganisation(req,res,"HOSPITAL");
};


const registerAmbulance = (req,res)=>{
    saveOrganisation(req,res,"AMBULANCE");
};


module.exports = {registerHospital,registerAmbulance};
