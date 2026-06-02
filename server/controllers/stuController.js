const stuModel=require("../models/stuModel")

const insertStu=async(req,res)=>{
    const student=await stuModel.create(req.body)
    res.send("Okk")

}

const getStu=async(req,res)=>{
    const student=await stuModel.find();
    res.send(student)
}


const Myedit=async(req,res)=>{
    const {id}=req.query;
    const student=await stuModel.findById(id);
    res.send(student)
}

module.exports={
    insertStu,
    getStu,
    Myedit
}