const User = require("../models/user")
const bcrypt = require("bcrypt")

const loginUser = async(req,res)=>{
    try{
        const {email,password}=req.body
        console.log("Login Request:",email)

        if(!email||!password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const userdata = await User.findOne({email})
        console.log("Found User:",userdata)

        if(!userdata){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        const validpassword = await bcrypt.compare(
            password,userdata.password
        )

        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            })
        }

        if(!userdata.isActive){
            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                name: userdata.name,
                email: userdata.email,
                role: userdata.role,
                organisationId: userdata.organisationId
            }
        })

    }catch(error){
        console.log("Login Error:",error.message)
        return res.status(500).json({
            success: false,
            message: "Login failed",
            data: error.message
        })
    }
}

const getusers = async(req,res)=>{
    try{
        const users = await User.find().select("-password")

        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {loginUser,getusers}