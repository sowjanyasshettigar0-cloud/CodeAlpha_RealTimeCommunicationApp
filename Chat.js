import React,{
useEffect,
useState
} from "react";


import socket from "../socket";



function Chat({room}){


const [msg,setMsg]=useState("");

const [messages,setMessages]=useState([]);



useEffect(()=>{


socket.on(

"message",

data=>{


setMessages(

prev=>[...prev,data]

);


});


},[]);




const send=()=>{


socket.emit(

"message",

{

room,

msg

}

);


setMsg("");

}



return(

<div className="chat">


<h3>
Chat
</h3>


<div>

{

messages.map((m,i)=>

<p key={i}>
{m.msg}
</p>

)

}

</div>



<input

value={msg}

onChange={(e)=>

setMsg(e.target.value)

}

/>



<button onClick={send}>
Send
</button>


</div>

)


}


export default Chat;