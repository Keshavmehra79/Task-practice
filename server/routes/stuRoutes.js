const express=require("express")
const route=express.Router();
const stuController=require("../controllers/stuController")
route.post("/insert",stuController.insertStu)
route.get("/display",stuController.getStu)
route.get("/myedit",stuController.Myedit)

module.exports=route;