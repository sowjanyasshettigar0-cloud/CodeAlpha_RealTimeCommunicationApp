import React,{useState} from "react";

import axios from "axios";



function FileShare(){


const [file,setFile]=useState(null);



const upload=async()=>{


const formData=new FormData();


formData.append(
"file",
file
);



await axios.post(

"http://localhost:5000/api/upload",

formData,

{

headers:{

Authorization:

"Bearer "+

localStorage.getItem("token")

}

}

);



alert(
"File uploaded securely"
);


}



return(

<div className="file">


<h3>
Secure File Sharing
</h3>


<input

type="file"

onChange={(e)=>

setFile(e.target.files[0])

}

/>


<button

onClick={upload}

>

Upload

</button>


</div>


)

}


export default FileShare;