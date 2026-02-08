const express = require("express");
const router = express.Router();
const {register, login, profile, logout } = require("../controllers/adminController.js")
const { authAdmin } = require("../middlewares/auth.js")
router.post("/register", register);
router.post("/login", login);
router.get("/profile", authAdmin, profile);
router.get("/logout", logout);
module.exports = router;
 
 
 