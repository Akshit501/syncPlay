import React, { useEffect, useState } from "react";
import axios from "axios";

export default function RoomPage({ roomId, users }) {
  const [roomUsers, setRoomUsers] = useState(users || []);

  // Fetch room details when entering
  useEffect(() => {
    axios.get(`http://localhost:5000/api/rooms/${roomId}`)
      .then((res) => setRoomUsers(res.data.users))
      .catch((err) => console.error(err));
  }, [roomId]);

  return (
    <div style={{ padding: 20 }}>
      <h2>🎶 Room: {roomId}</h2>
      <h3>👥 Users in this room:</h3>
      <ul>
        {roomUsers.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </div>
  );
}
