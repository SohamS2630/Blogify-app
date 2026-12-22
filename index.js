require("dotenv").config();

const express = require('express');
const path = require('path');
const userRoute = require("./routes/user.js");
const blogRoute = require("./routes/blog.js");
const Blog = require("./models/blog.js");
const mongoose = require("mongoose");
const cookieparser = require("cookie-parser");
const { CheckAuthenticationCookie } = require('./middlewares/auth.js');

const app = express();
const PORT = 8000;

mongoose.connect("mongodb://127.0.0.1:27017/blogify")
.then((e) => console.log("MongoDB connected...")); 
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({extended:false})); 
app.use(cookieparser());
app.use(CheckAuthenticationCookie('token'));
app.use(express.static(path.resolve("./public")));


app.get("/",async (req,res)=>{
    const allBlogs = await Blog.find({});
    return res.render("home",{
        user:req.user,
        blogs:allBlogs,
    });
})
app.use("/user",userRoute);
app.use("/blog",blogRoute);

app.listen(PORT, ()=>console.log("server started..."));