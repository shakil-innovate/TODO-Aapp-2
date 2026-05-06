const express=require("express");
const router=express.Router();

//controller
//taling to db,hashing passwords
const {register,login,refreshToken,logout}=require("../controllers/authController");
//check a valid JWT token before access
const auth=require("../middleware/authMiddleware");

router.post("/register",register);
router.post("/login",login);
router.post("/refresh",refreshToken);
router.post("/logout",auth,logout);

module.exports=router;

