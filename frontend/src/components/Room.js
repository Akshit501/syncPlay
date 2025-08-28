export default function Room({ roomId, users }) {
  return (
    <div>
      <h2>Room: {roomId}</h2>
      <h3>Users:</h3>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </div>
  );
}
