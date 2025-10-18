import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("http://localhost/miniproject/backend/read.php")
      .then((response) => response.json())
      .then((data) => setTodos(data))
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo List 📝</h1>

      {todos.length === 0 ? (
        <p>ยังไม่มีข้อมูล</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.title} - {todo.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;