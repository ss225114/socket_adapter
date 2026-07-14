import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    // Connect and join a room
    socket.emit("join-room", "room1");

    // Listen for a broadcast from the server
    socket.on("global-notice", (msg) => {
      console.log("Received global notice:", msg);
      setMessage(msg);
    });

    socket.on("room1-event", (msg) => {
      console.log("Received room1-event:", msg);
      setMessage(msg);
    });

    // Cleanup
    // return () => {
    //   socket.disconnect();
    // };
  }, []);

  return (
    <div>
      <h2>Socket.IO React Client</h2>
      <p><strong>Received:</strong> {message}</p>
    </div>
  );
}

export default App
