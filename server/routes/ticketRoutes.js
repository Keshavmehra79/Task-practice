const router = require("express").Router();

const Ticket = require("../models/Ticket");

const auth = require("../controllers/auth");


// CREATE TICKET
router.post("/create", auth, async(req,res)=>{

    const ticket = await Ticket.create({
        title:req.body.title,
        description:req.body.description,
        createdBy:req.user.id
    });

    res.json(ticket);
});


// GET ALL TICKETS
router.get("/all", auth, async(req,res)=>{

    const tickets = await Ticket.find()
    .populate("createdBy","name email");

    res.json(tickets);
});


// UPDATE STATUS
router.put("/update/:id", auth, async(req,res)=>{

    const ticket = await Ticket.findByIdAndUpdate(
        req.params.id,
        {
            status:req.body.status
        },
        {new:true}
    );

    res.json(ticket);
});

module.exports = router;