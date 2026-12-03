
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

const connectDB = require("./config/db")

dotenv.config()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const organisationRoutes = require("./routes/organisationRoutes")
const {errormiddleware} = require("./middleware/errorhandlingmiddleware")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/organisations", organisationRoutes)


app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.use(errormiddleware)

const startServer = async()=>{
    try{
        await connectDB()

        app.listen(5001,()=>{
            console.log("Server is running on port 5001")
            console.log("GoldenHour Backend Started")
        })

    }catch(error){
        console.log("Server startup failed:",error.message)
    }
}

startServer()
