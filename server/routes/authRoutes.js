const express=require("express")
const router=express.Router();
const bcrypt=require("bcryptjs")
const jwt=require('jsonwebtoken')
const User=require("../models/User")
router.post("/login", async(req,res)=>{

    const {email,password} = req.body;

    const user = await User.findOne({email:email});

    if(!user){
        return res.json({msg:"User not found"});
    }



    const token = jwt.sign(
        {
            id:user._id,
            role:user.role
        },
        "secretkey"
    );

    res.json({
        token: token,
        role:user.role
    });

});

module.exports=router