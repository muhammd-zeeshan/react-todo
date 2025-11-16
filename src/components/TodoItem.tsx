export default function TodoItem({ text }) {
  return (
    <div style={{ padding: 6, borderBottom: "1px solid #eee" }}>
      {text}
    </div>
  );
}
