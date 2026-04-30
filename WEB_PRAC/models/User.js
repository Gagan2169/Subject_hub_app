const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
    favSubject:{type:String,required:true},
    age:Number,
    collegeYear:Number,
    teacherName:{type:String,required:true}
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User",userSchema);