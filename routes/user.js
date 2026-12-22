const Router = require('express');
const USER = require('../models/user');
const bcrypt = require("bcrypt");

const router = Router();

router.get("/signin",(req,res)=>{
    return res.render("signin");
})

router.get("/signup",(req,res)=>{
    return res.render("signup");
})

router.get("/logout",(req,res)=>{
    res.clearCookie("token").redirect("/");
})

router.post("/signup",async (req,res)=>{
    const { fullname,email,password } = req.body;
    await USER.create({
        fullname,
        email,
        password
    });
    return res.render("home");
});

router.post("/signin",async(req,res)=>{
    const {email,password} = req.body;

    try {  
        const token = await USER.MatchPasswordAndGenerateToken(email, password);
        return res.cookie("token",token).redirect("/");
    } catch (error) {
        return res.render("signin",{
            error:"Incorrect Password or Email",
        });
    }
})


module.exports = router;

