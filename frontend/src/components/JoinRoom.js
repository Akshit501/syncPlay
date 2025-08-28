
import { useState } from "react";
import API from "../api";

export default function JoinRoom({ onJoined }) {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  const handleJoin = async () => {
    const res = await API.post("/rooms/join", { roomId, username });
    onJoined(roomId, res.data.users);
  };

  return (
    <div>
      <h2>Join Room</h2>
      <input
        type="text"
        placeholder="Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleJoin}>Join</button>
    </div>
  );
}
