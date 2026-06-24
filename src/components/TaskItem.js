import React, { useState } from "react";

function TaskItem({ task, index, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
    if (newText.trim() === "") return;
    editTask(index, newText);
    setIsEditing(false);
  };

  return (
    <li className="flex justify-between items-center mb-2">
      {isEditing ? (
        <>
          <input
            className="border px-2 py-1 rounded"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />

          <button
            className="ml-2 text-green-500"
            onClick={handleEdit}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span
            className={`cursor-pointer ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
            onClick={() => toggleTask(index)}
          >
            {task.text}
          </span>

          <div>
            <button
              className="ml-2 text-yellow-500"
              onClick={() => setIsEditing(true)}
            >
              ✏️
            </button>

            <button
              className="ml-2 text-red-500"
              onClick={() => deleteTask(index)}
            >
              ❌
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;