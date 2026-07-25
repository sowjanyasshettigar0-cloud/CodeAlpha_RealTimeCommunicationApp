import React,{useState} from "react";

import axios from "axios";

import {
useNavigate
} from "react-router-dom";


function Register(){


const navigate=useNavigate();



const [data,setData]=useState({

name:"",
email:"",
password:""

});



const register=async()=>{


await axios.post(

"http://localhost:5000/api/auth/register",

data

);


alert("Registration Successful");


navigate("/");


}



return(

<div className="auth-container">


<div className="card">


<h1>
Create Account
</h1>



<input

placeholder="Name"

onChange={(e)=>

setData({

...data,

name:e.target.value

})

}

/>



<input

placeholder="Email"

onChange={(e)=>

setData({

...data,

email:e.target.value

})

}

/>



<input

type="password"

placeholder="Password"

onChange={(e)=>

setData({

...data,

password:e.target.value

})

}

/>



<button onClick={register}>

Register

</button>



<p onClick={()=>navigate("/")}>
Already have account?
</p>


</div>


</div>


)

}


export default Register;