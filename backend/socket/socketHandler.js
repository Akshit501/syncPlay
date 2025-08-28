export default (io, socket) => {
  // Join room
  socket.on("join_room", (roomCode) => {
    socket.join(roomCode);
    console.log(`User ${socket.id} joined room ${roomCode}`);
    io.to(roomCode).emit("user_joined", socket.id);
  });

  // Play / Pause
  socket.on("play", (roomCode) => {
    io.to(roomCode).emit("play");
  });

  socket.on("pause", (roomCode) => {
    io.to(roomCode).emit("pause");
  });

  // Chat message
  socket.on("chat_message", ({ roomCode, message }) => {
    io.to(roomCode).emit("chat_message", { user: socket.id, message });
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
};
