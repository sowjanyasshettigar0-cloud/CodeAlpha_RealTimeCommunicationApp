import React,{useState} from "react";

import axios from "axios";

import {
useNavigate
} from "react-router-dom";


function Login(){


const navigate=useNavigate();


const [data,setData]=useState({

email:"",
password:""

});



const login=async()=>{


const res=await axios.post(

"http://localhost:5000/api/auth/login",

data

);



localStorage.setItem(

"token",

res.data.token

);



navigate("/dashboard");


}



return(

<div className="auth-container">


<div className="card">


<h1>
Login
</h1>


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



<button onClick={login}>
Login
</button>



<p

onClick={()=>navigate("/register")}

>

Create new account

</p>


</div>


</div>

)


}


export default Login;