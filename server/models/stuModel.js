const mongoose=require("mongoose")
const stuSchema=new mongoose.Schema({
    name:String,
    email:String,
    mobile:Number,
    city:String
})

module.exports=mongoose.model("student",stuSchema)