
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

const connectDB = require("./config/db")

dotenv.config()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const organisationRoutes = require("./routes/organisationRoutes")
const limiter = require("./middleware/ratelimitmiddleware");
const {errormiddleware} = require("./middleware/errorhandlingmiddleware")

const app = express()

app.use(express.json())
const allowedorigins=[
   "http://localhost:5173",
   "https://golden-hour-nine-coral.vercel.app/"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET","POST","PUT","DELETE","PATCH"],
    allowedHeader: ["content-type","Authorization"]
}
app.use(cors(corsOptions))

app.use(limiter);
app.use("/api/auth",limiter, authRoutes)
app.use("/api/users",limiter, userRoutes)
app.use("/api/organisations",limiter, organisationRoutes)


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

        app.listen(5001,"0.0.0.0",()=>{
            console.log("Server is running on port 5001")
            console.log("GoldenHour Backend Started")
        })

    }catch(error){
        console.log("Server startup failed:",error.message)
    }
}

startServer()
