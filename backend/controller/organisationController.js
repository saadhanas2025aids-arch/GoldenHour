
const Organisation = require("../models/organisation");

const saveOrganisation = async(req, res, next, organisationType)=>{
    try{
        const {organisationName,email} = req.body;

        const existingOrganisation = await Organisation.findOne({email});

        console.log(existingOrganisation);

        if(existingOrganisation){
            const error = new Error("Organisation already registered");
            error.statusCode = 409;
            throw error;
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
            error.statusCode = 400;
            error.message = "Validation Error";
        }

        if(error.code === 11000){
            error.statusCode = 409;
            error.message = "Email already exists";
        }

        next(error);
    }
};


const registerHospital = (req,res,next)=>{
    saveOrganisation(req,res,next,"HOSPITAL");
};


const registerAmbulance = (req,res,next)=>{
    saveOrganisation(req,res,next,"AMBULANCE");
};


module.exports = {registerHospital,registerAmbulance};
