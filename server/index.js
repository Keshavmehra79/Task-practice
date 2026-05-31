// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const authRoutes = require("./routes/authRoutes");
// const ticketRoutes = require("./routes/ticketRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect("mongodb://127.0.0.1:27017/ticketdb")
// .then(()=>console.log("MongoDB Connected"))
// .catch((err)=>console.log(err));

// app.use("/api/auth", authRoutes);
// app.use("/api/tickets", ticketRoutes);

// app.listen(9000, ()=>{
//     console.log("Server running on port 9000");
// });


// student project start from here

const express=require("express")
const app=express();
const cors=require("cors")
const mongoose=require("mongoose")
const stuRouter=require("./routes/stuRoutes")
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/31maydb").then(()=>{
    console.log("Db connected")
})




app.use("/student",stuRouter)
app.listen(9000,()=>{
    console.log("Server running on port 9000")
})