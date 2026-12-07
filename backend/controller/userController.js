
const User = require("../models/user")
const bcrypt = require("bcrypt")
const Organisation = require("../models/organisation")


const getusers = async(req,res,next)=>{
    try{
        const users = await User.find().select("-password")

        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })

    }catch(error){
        next(error)
    }
}


const createUser = async(req,res,next)=>{
    try{
        const {name,email,password,role,organisationId} = req.body

        if(!name || !email || !password || !role){
            const error = new Error("All fields are required")
            error.statusCode = 400
            throw error
        }

        const creator = await User.findById(req.user.id)

        if(!creator){
            const error = new Error("Creator not found")
            error.statusCode = 404
            throw error
        }

        let allowedRoles = []

        if(creator.role === "ADMIN"){
            allowedRoles = ["DISPATCHER","HOSPITAL_ADMIN","AMBULANCE_ADMIN"]
        }

        if(creator.role === "HOSPITAL_ADMIN"){
            allowedRoles = ["HOSPITAL_STAFF"]
        }

        if(creator.role === "AMBULANCE_ADMIN"){
            allowedRoles = ["AMBULANCE_CREW"]
        }

        if(!allowedRoles.includes(role)){
            const error = new Error("You cannot create this role")
            error.statusCode = 403
            throw error
        }

        let userOrganisationId = null

        if(role === "HOSPITAL_ADMIN" || role === "AMBULANCE_ADMIN"){
            if(!organisationId){
                const error = new Error("Organisation ID is required")
                error.statusCode = 400
                throw error
            }

            const organisation = await Organisation.findById(organisationId)

            if(!organisation){
                const error = new Error("Organisation not found")
                error.statusCode = 404
                throw error
            }

            if(role === "HOSPITAL_ADMIN" && organisation.organisationType !== "HOSPITAL"){
                const error = new Error("Select a Hospital organisation")
                error.statusCode = 400
                throw error
            }

            if(role === "AMBULANCE_ADMIN" && organisation.organisationType !== "AMBULANCE"){
                const error = new Error("Select an Ambulance organisation")
                error.statusCode = 400
                throw error
            }

            userOrganisationId = organisation._id
        }

        if(role === "HOSPITAL_STAFF" || role === "AMBULANCE_CREW"){
            if(!creator.organisationId){
                const error = new Error("Organisation not assigned")
                error.statusCode = 400
                throw error
            }

            userOrganisationId = creator.organisationId
        }

        const existingUser = await User.findOne({email})

        if(existingUser){
            const error = new Error("Email already exists")
            error.statusCode = 400
            throw error
        }

        const hashedpassword = await bcrypt.hash(password,10)

        const newUser = new User({
            name,
            email,
            password: hashedpassword,
            role,
            organisationId: userOrganisationId
        })

        await newUser.save()

        res.status(201).json({
            success: true,
            message: "User account created successfully"
        })

    }catch(error){
        next(error)
    }
}


const getUserById = async(req,res,next)=>{
    try{
        const userdata = await User.findById(req.user.id).select("-password")

        if(!userdata){
            const error = new Error("User not found")
            error.statusCode = 404
            throw error
        }

        res.status(200).json({
            success: true,
            message: "User data fetched successfully",
            data: userdata
        })

    }catch(error){
        next(error)
    }
}

const updateUserDetails=async(req,res,next)=>{
    try{
        const {id,name,email,age}=req.body;
        const update={}

        if(id===undefined) {
            return res.status(400).json({
                success: false,
                message: "need id to update"
            })
        }

        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success: false,
                message: "no new data found"
            })
        }

        const updatedUser=await User.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password")

        if(!updatedUser){
            return res.status(409).json({
                success: false,
                message: "no user id found"
            })
        }

        res.status(200).json({
            success: true,
            message: "data updated"
        })

    }catch(error){
        next(error)
    }
}

module.exports = {getusers,createUser,getUserById,updateUserDetails}
