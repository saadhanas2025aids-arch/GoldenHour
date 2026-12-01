
const express = require("express")
const router = express.Router()

const { loginUser, getusers } = require("../controller/userController");
router.post("/login",loginUser)
router.get("/getusers",getusers)

module.exports = router
