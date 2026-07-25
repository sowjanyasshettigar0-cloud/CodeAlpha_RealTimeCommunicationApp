import React,{
useEffect,
useRef,
useState
} from "react";


import socket from "../socket";



function VideoRoom({room}){


const videoRef=useRef();

const [stream,setStream]=useState();



useEffect(()=>{


navigator.mediaDevices

.getUserMedia({

video:true,

audio:true

})

.then(stream=>{


videoRef.current.srcObject=stream;


setStream(stream);



socket.emit(

"join-room",

room

);



});



},[room]);




// Screen Share


const shareScreen=async()=>{


const screen=

await navigator.mediaDevices

.getDisplayMedia({

video:true

});



videoRef.current.srcObject=

screen;



}




return(

<div className="video-box">


<h2>
Video Meeting
</h2>



<video

ref={videoRef}

autoPlay

muted

/>


<br/>


<button

onClick={shareScreen}

>

Share Screen

</button>


</div>

)


}


export default VideoRoom;