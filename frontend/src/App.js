import React, { useState } from "react";
import CreateRoom from "./components/CreateRoom";
import JoinRoom from "./components/JoinRoom";
import RoomPage from "./RoomPage";

function App() {
  const [roomId, setRoomId] = useState(null);
  const [users, setUsers] = useState([]);

  return (
    <div style={{ padding: 20 }}>
      <h1>🎵 Music Party</h1>

      {/* If not in a room yet → show create/join */}
      {!roomId && (
        <>
          <CreateRoom onRoomCreated={(id) => setRoomId(id)} />
          <JoinRoom
            onJoined={(id, users) => {
              setRoomId(id);
              setUsers(users);
            }}
          />
        </>
      )}

      {/* If inside a room → show room page */}
      {roomId && <RoomPage roomId={roomId} users={users} />}
    </div>
  );
}

export default App;
