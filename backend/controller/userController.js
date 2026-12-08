
const User = require("../models/user")
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");

const { GetObjectCommand } = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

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

const uploadProfilePhoto = async (req, res) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};


const getProfilePhoto = async (req, res) => {
  try {
    // Find the authenticated user's document
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether the user has uploaded a photo
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    // Create a command to retrieve the S3 object
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    // Generate a temporary URL valid for one hour
    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};


module.exports = {getusers,createUser,getUserById,updateUserDetails,uploadProfilePhoto, getProfilePhoto}
