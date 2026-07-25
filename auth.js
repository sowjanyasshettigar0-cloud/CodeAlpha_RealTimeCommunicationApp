const router=require("express").Router();

const User=require("../models/User");

const bcrypt=require("bcrypt");

const jwt=require("jsonwebtoken");



router.post("/register",async(req,res)=>{

try{

const {name,email,password}=req.body;

const hash=await bcrypt.hash(password,10);

const user=new User({

name,
email,
password:hash

});

await user.save();

res.json({

message:"Registered Successfully"

});

}catch(error){

console.error(error);

res.status(500).json({message:"Registration failed"});

}

});




router.post("/login",async(req,res)=>{


const {email,password}=req.body;


const user=await User.findOne({email});


if(!user)

return res.status(400).json({

message:"User not found"

});



const valid=await bcrypt.compare(

password,

user.password

);



if(!valid)

return res.status(400).json({

message:"Wrong password"

});



const token=jwt.sign(

{id:user._id},

process.env.JWT_SECRET,

{expiresIn:'8h'}

);

res.json({

token,

user:{

id:user._id,
name:user.name,
email:user.email

}

});


});



module.exports=router;