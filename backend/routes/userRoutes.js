const express = require("express")
const router = express.Router()

const { getusers, createUser,getUserById } = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")


router.get("/getusers",
    authmiddleware,
    authorizedrole("ADMIN"),
    getusers
);

router.post("/create",
    authmiddleware,
    authorizedrole("ADMIN", "HOSPITAL_ADMIN", "AMBULANCE_ADMIN"),
    createUser
)
router.get("/profile",
    authmiddleware,
    getUserById
)

module.exports = router;