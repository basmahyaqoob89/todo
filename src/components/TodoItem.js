import React, { useState } from "react";

function TodoItem({ task, deleteTask, toggleCompleted, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  function handleEdit() {
    setIsEditing(true);
  }

  function handleSave() {
    if (!editText) return;
    editTask(task.id, editText);
    setIsEditing(false);
  }

  return (
    <div className="flex items-center justify-between bg-gray-100 p-2.5 px-3 mb-2 rounded shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleCompleted(task.id)}
        className="mr-2"
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 border border-gray-300 rounded p-1 mr-2"
          />
          <button
            onClick={handleSave}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-2 py-1 rounded mr-2"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <p
            className={`m-0 flex-1 pl-2.5 ${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.text}
          </p>
          <button
            onClick={handleEdit}
            className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-2 py-1 rounded mr-2"
          >
            Edit
          </button>
        </>
      )}

      <button
        onClick={() => deleteTask(task.id)}
        className="bg-red-500 hover:bg-red-700 text-white font-bold px-2 py-1 rounded"
      >
        X
      </button>
    </div>
  );
}

export default TodoItem;
