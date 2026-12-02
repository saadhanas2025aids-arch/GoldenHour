const express = require("express")
const router = express.Router()

const { loginUser, getusers } = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.post("/login", loginUser)

router.get("/getusers",
    authmiddleware,
    authorizedrole("ADMIN"),
    getusers
);

module.exports = router;