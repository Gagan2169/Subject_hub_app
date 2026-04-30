const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("./config/passport");
const path = require("path");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/test")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.use(session({
    secret:"secret",
    resave:false,
    saveUninitialized:false
}));

app.use(passport.initialize());
app.use(passport.session());

app.use((req,res,next)=>{
    res.locals.currentUser = req.user;
    next();
});

app.use(require("./routes/auth"));
app.use(require("./routes/subject"));

app.get("/",(req,res)=>res.redirect("/login"));

app.listen(3000,()=>console.log("Server running"));