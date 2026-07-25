const router=require("express").Router();


const verifyToken=
require("../middleware/authMiddleware");


const User=require("../models/User");


const {
encrypt
}=require("../utils/encryption");



router.get(

"/profile",

verifyToken,

async(req,res)=>{


const user=

await User.findById(

req.user.id

);



const secureData=

encrypt(

JSON.stringify(user)

);



res.json({

data:secureData

});


});


module.exports=router;