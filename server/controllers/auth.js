const jwt = require("jsonwebtoken");
module.exports = function(req,res,next){

    const token = req.headers.authorization;

    if(!token){
        return res.status(401).json({msg:"No token"});
    }

    try{

        const verified = jwt.verify(token,"secretkey");

        req.user = verified;

        next();

    }catch(err){
        res.status(401).json({msg:"Invalid token"});
    }
}