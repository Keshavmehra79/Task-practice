const stuModel=require("../models/stuModel")

const insertStu=async(req,res)=>{
    const student=await stuModel.create(req.body)
    res.send("Okk")

}

const getStu=async(req,res)=>{
    const student=await stuModel.find();
    res.send(student)
}


module.exports={
    insertStu,
    getStu
}