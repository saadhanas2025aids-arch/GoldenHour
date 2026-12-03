
const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const loginUser = async(req,res,next)=>{
    try{
        const {email,password}=req.body
        console.log("Login Request:",email)

        if(!email||!password){
            const error = new Error("All fields are mandatoryly required")
            error.statusCode = 400
            throw error
        }

        const userdata = await User.findOne({email})
        console.log("Found User:",userdata)

        if(!userdata){
            const error = new Error("User not found")
            error.statusCode = 404
            throw error
        }

        const validpassword = await bcrypt.compare(
            password,userdata.password
        )

        if(!validpassword){
            const error = new Error("Incorrect password")
            error.statusCode = 400
            throw error
        }

        if(!userdata.isActive){
            const error = new Error("Account is inactive")
            error.statusCode = 403
            throw error
        }

        const token= jwt.sign({
            id: userdata._id,
            role: userdata.role
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        })

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                name: userdata.name,
                email: userdata.email,
                role: userdata.role,
                organisationId: userdata.organisationId
            }
        })

    }catch(error){
        next(error)
    }
}

module.exports = {loginUser}
