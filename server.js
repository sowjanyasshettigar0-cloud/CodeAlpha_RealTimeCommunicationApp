const express=require("express");

const http=require("http");

const cors=require("cors");

const dotenv=require("dotenv");

const connectDB=require("./config/db");

const {Server}=require("socket.io");


dotenv.config();


const app=express();


app.use(cors());

app.use(express.json());
app.use("/uploads", express.static("uploads"));

connectDB();



app.use("/api/auth",

require("./routes/auth")

);
app.use(
"/api/user",
require("./routes/user")
);
app.use(

"/api/upload",

require("./routes/upload")

);



const server=http.createServer(app);



const io=new Server(server,{

cors:{

origin:"http://localhost:3000"

}

});




io.on("connection",(socket)=>{

let currentRoom;


console.log(

"User Connected",

socket.id

);



// join room

socket.on(

"join-room",

(room)=>{

currentRoom = room;


socket.join(room);


socket.to(room).emit(

"user-connected",

socket.id

);


});



// WebRTC signal

socket.on(

"signal",

data=>{


socket.to(data.room)

.emit(

"signal",

data

);


});



// chat

socket.on(

"message",

data=>{


io.to(data.room)

.emit(

"message",

data

);


});



// whiteboard

socket.on(

"draw",

data=>{


socket.to(data.room)

.emit(

"draw",

data

);


});



socket.on(

"disconnect",

()=>{

if(currentRoom){

socket.to(currentRoom).emit(

"user-disconnected",

socket.id

);

}

console.log(

"User disconnected",

socket.id

);

});


});




server.listen(

process.env.PORT || 5000,

()=>{

console.log(

`Server running on ${process.env.PORT || 5000}`

);

}

);