const express = require("express");
const router = express.Router();
const Subject = require("../models/Subject");

router.get("/subject",async(req,res)=>{
    const subjects=await Subject.find();
    res.render("subject/index",{subjects});
});

router.get("/subject/:id/edit",async(req,res)=>{
    const subject=await Subject.findById(req.params.id);
    res.render("subject/edit",{subject});
});

router.post("/subject/:id",async(req,res)=>{
    const {subjectName,...rest}=req.body;
    await Subject.findByIdAndUpdate(req.params.id,rest);
    res.redirect("/subject");
});

module.exports=router;