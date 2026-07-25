const router=require("express").Router();


const multer=require("multer");

const verifyToken=
require("../middleware/authMiddleware");



const storage=

multer.diskStorage({

destination:function(req,file,cb){

cb(null,"uploads/")

},


filename:function(req,file,cb){


cb(

null,

Date.now()+"-"+file.originalname

);


}


});



const upload=

multer({

storage

});





router.post(

"/",

verifyToken,

upload.single("file"),

(req,res)=>{


res.json({

message:"File uploaded successfully",

file:req.file.filename

});


}

);



module.exports=router;