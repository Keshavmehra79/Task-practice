const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    title:String,
    description:String,
    
    status:{
        type:String,
        default:"Pending"
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

module.exports = mongoose.model("Ticket",ticketSchema);