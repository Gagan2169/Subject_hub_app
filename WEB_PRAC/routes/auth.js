const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");

router.get("/register",(req,res)=>res.render("auth/register"));

router.post("/register",async(req,res)=>{
    const {username,password}=req.body;
    const user=new User(req.body);
    const newUser=await User.register(user,password);
    req.login(newUser,err=>{
        if(err) return next(err);
        res.redirect("/subject");
    });
});

router.get("/login",(req,res)=>res.render("auth/login"));

router.post("/login",
passport.authenticate("local",{failureRedirect:"/login"}),
(req,res)=>res.redirect("/subject"));

router.get("/logout",(req,res)=>req.logout(()=>res.redirect("/login")));

module.exports=router;