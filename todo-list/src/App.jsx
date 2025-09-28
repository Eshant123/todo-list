import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [todo, setTodo] = useState([]);

  const handleClicked = () => {
    if (inputText.trim() == "") return;
    const item = {
      id: todo.length,
      text: inputText,
      complited: false,
    };
    setTodo((prev) => [...prev, item]);
    setInputText("");
  };
  const toggleChecked = (id) => {
    setTodo(
      todo.map((t) => {
        if (t.id === id) {
          return {
            ...t,
            complited: !t.complited,
          };
        } else {
          return t;
        }
      })
    );
  };
  const handleDelete = (id) => {
    setTodo(todo.filter((t) => t.id !== id));
  };

  return (
    <div>
      <input
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        type="text"
        placeholder="Add ToDo list"
        style={{ width: "30%", height: "40px" }}
      />
      <button
        onClick={handleClicked}
        style={{ padding: "15px 15px", margin: "10px 15px ", fontSize: "20px" }}
      >
        Add
      </button>
      <ul>
        {todo.map((t) => (
          <li key={t.id}>
            {
              <input
                type="checkBox"
                checked={t.complited}
                onChange={() => toggleChecked(t.id)}
              />
            }
            <span style={{ textDecoration: t.complited ? "line-through" : "" }}>
              {t.text}
              <button onClick={() => handleDelete(t.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
