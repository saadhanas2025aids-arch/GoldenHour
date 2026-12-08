const express = require("express")
const router = express.Router()

const { getusers, createUser,getUserById, updateUserDetails, uploadProfilePhoto,getProfilePhoto } = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware");


router.get("/getusers",
    authmiddleware,
    authorizedrole("ADMIN"),
    getusers
);

router.post("/create",
    authmiddleware,
    authorizedrole("ADMIN", "HOSPITAL_ADMIN", "AMBULANCE_ADMIN"),
    createUser
);

router.get("/profile",
    authmiddleware,
    getUserById
);

router.patch("/updateUserDetails",
    authmiddleware,
    authorizedrole("ADMIN"),
    updateUserDetails
);

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports = router;