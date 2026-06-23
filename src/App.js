import React, { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
function App() {
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

 
  const addTask = () => {
    if (text === "") return;
    setTasks([...tasks, { text: text, completed: false }]);
    setText("");
  };

  
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  
  const toggleTask = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(newTasks);
  };

  
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });
  const editTask = (index, newText) => {
  const newTasks = tasks.map((task, i) =>
    i === index ? { ...task, text: newText } : task
  );
  setTasks(newTasks);
};

  useEffect(() => {
  const saved = localStorage.getItem("tasks");

  if (saved) {
    setTasks(JSON.parse(saved));
  }

  setLoaded(true);
}, []);

 useEffect(() => {
  if (loaded) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}, [tasks, loaded]);

  return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
    
    <h1 className="text-3xl font-bold mb-4">Task Tracker</h1>

    <div className="bg-white p-6 rounded-lg shadow-md w-80">
      
      <TaskInput 
        text={text} 
        setText={setText} 
        addTask={addTask} 
      />

      <div className="flex justify-between my-4">
        <button onClick={() => setFilter("all")} className="px-2 py-1 bg-gray-200 rounded">All</button>
        <button onClick={() => setFilter("active")} className="px-2 py-1 bg-blue-200 rounded">Active</button>
        <button onClick={() => setFilter("completed")} className="px-2 py-1 bg-green-200 rounded">Completed</button>
      </div>

      <TaskList 
        tasks={filteredTasks} 
        toggleTask={toggleTask} 
        deleteTask={deleteTask}
        editTask={editTask}
      />

    </div>
  </div>
);
}
export default App;