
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
const getOrganisationStats = async(req,res,next)=>{
    try{
        const totalHospitals = await Organisation.countDocuments({
            organisationType: "HOSPITAL"
        });

        const totalAmbulance = await Organisation.countDocuments({
            organisationType: "AMBULANCE"
        });

        const pendingRequests = await Organisation.countDocuments({
            status: "PENDING"
        });

        res.status(200).json({
            success: true,
            data: {
                totalHospitals,
                totalAmbulance,
                pendingRequests
            }
        });

    }catch(error){
        next(error);
    }
};

const getPendingOrganisations = async(req,res,next)=>{
    try{
        const data = await Organisation.find({
            status: "PENDING"
        });

        res.status(200).json({
            success: true,
            data: data
        });

    }catch(error){
        next(error);
    }
};

const updateOrganisationStatus = async(req,res,next)=>{
    try{
        const {status} = req.body;
        const {id} = req.params;

        const updatedOrganisation = await Organisation.findByIdAndUpdate(
            id,
            {status},
            {
                new: true,
                runValidators: true
            }
        );

        if(!updatedOrganisation){
            const error = new Error("Organisation not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Organisation status updated successfully",
            data: updatedOrganisation
        });

    }catch(error){
        next(error);
    }
};

module.exports = {registerHospital,registerAmbulance,getOrganisationStats,getPendingOrganisations,updateOrganisationStatus};
