import TodoItem from "./TodoItem";

export default function TodoList({ items }) {
  return (
    <div>
      {items.map((item, i) => (
        <TodoItem key={i} text={item} />
      ))}
    </div>
  );
}
