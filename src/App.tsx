import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text: string) => {
    setTodos((prev) => [...prev, text]);
  };

  return (
    <div style={{ width: 400, margin: "50px auto" }}>
      <h2>Todo App</h2>
      <TodoInput onAdd={addTodo} />
      <TodoList items={todos} />
    </div>
  );
}

export default App;
