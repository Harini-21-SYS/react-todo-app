import './App.css';
import { useState, useEffect } from 'react';

function Todo() {
  const [task, setTask] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);


  useEffect(() => {
    const storedMode = localStorage.getItem("darkMode");
    if (storedMode) {
      setDarkMode(JSON.parse(storedMode));
    }
  }, []);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { text: task, completed: false }]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  return (
    <div className={`todo-container ${darkMode ? "dark" : ""}`}>
      <h2>To-Do App</h2>

    
     <button onClick={()=>setDarkMode(!darkMode)}> {darkMode ? "☀ Light Mode" : "🌙 Dark Mode "}</button>

     

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          tasks.map((t, index) => (
            <li
              key={index}
              className={t.completed ? "completed" : ""}
            >
              {t.text}
              <button onClick={() => toggleTask(index)}>✔</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Todo;
