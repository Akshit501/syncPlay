import React from "react";
import axios from "axios";

export default function CreateRoom({ onRoomCreated }) {
  const handleCreate = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/rooms/create");
      onRoomCreated(res.data.roomId); // pass roomId back to App
      alert(`✅ Room created! ID: ${res.data.roomId}`);
    } catch (err) {
      console.error("Error creating room:", err);
      alert("❌ Failed to create room");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={handleCreate}>➕ Create Room</button>
    </div>
  );
}
