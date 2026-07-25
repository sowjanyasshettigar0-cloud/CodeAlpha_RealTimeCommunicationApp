import React, { useState } from "react";
import Navbar from "./Navbar";
import VideoRoom from "./VideoRoom";
import Chat from "./Chat";
import Whiteboard from "./Whiteboard";
import FileShare from "./FileShare";
import "./Dashboard.css";

function Dashboard() {
  const [room, setRoom] = useState("");
  const [join, setJoin] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <h1>Real-Time Communication App</h1>
        <h3>CodeAlpha Internship Task 4</h3>
        <p className="subtitle">Hi {user?.name || "Guest"}, enter a room ID to start a meeting.</p>
        <div className="room-control">
          <input
            placeholder="Enter Room ID"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <button onClick={() => setJoin(true)} disabled={!room.trim()}>Join Meeting</button>
        </div>

        {join && (
          <>
            <div className="session-bar">
              <span>Meeting room: <strong>{room}</strong></span>
              <button className="leave-button" onClick={() => setJoin(false)}>Leave Meeting</button>
            </div>
            <VideoRoom room={room} />
            <div className="tools">
              <Chat room={room} />
              <Whiteboard room={room} />
              <FileShare />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
