const express = require("express")
const router = express.Router();
const{require,login,logout, Register}= require("../controllers/authController");
router.post("/register"Register);
router.post("/login"login);
router.get("/logout"logout);
module.exports=router;

