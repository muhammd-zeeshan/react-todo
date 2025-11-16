import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Write a todo..."
        style={{ padding: 8 }}
      />
      <button onClick={handleSubmit} style={{ marginLeft: 10, padding: 8 }}>
        Add
      </button>
    </div>
  );
}
