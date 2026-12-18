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
    const user = await USER.matchPassword(email, password);

    if(!user) return res.render("signin");
    console.log("User loggedin:",user.email);

    return res.render("home");
})


module.exports = router;

