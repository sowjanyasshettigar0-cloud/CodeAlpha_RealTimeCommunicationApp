import React,{
useEffect,
useRef
} from "react";


import socket from "../socket";



function Whiteboard({room}){


const canvas=useRef();


useEffect(()=>{


const ctx=

canvas.current.getContext("2d");



canvas.current.width=500;

canvas.current.height=300;



canvas.current.onmousemove=(e)=>{


if(e.buttons===1){


ctx.lineTo(

e.nativeEvent.offsetX,

e.nativeEvent.offsetY

);


ctx.stroke();


socket.emit(

"draw",

{

room,

x:e.nativeEvent.offsetX,

y:e.nativeEvent.offsetY

}

);



}


};



socket.on(

"draw",

data=>{


ctx.lineTo(

data.x,

data.y

);


ctx.stroke();



});


},[]);



return(

<div>


<h3>
Collaborative Whiteboard
</h3>


<canvas

ref={canvas}

/>


</div>

)


}


export default Whiteboard;