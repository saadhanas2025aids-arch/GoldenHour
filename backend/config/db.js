const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI)

    console.log("Database:", mongoose.connection.name);
console.log("Collection:", mongoose.connection.collection("users").collectionName);
console.log("User Count:", await mongoose.connection.collection("users").countDocuments());

    console.log("MongoDB Connected to GoldenHour")
    console.log("Database Name:", mongoose.connection.name)
    console.log("MongoDB Host:", mongoose.connection.host)
}

module.exports = connectDB;
