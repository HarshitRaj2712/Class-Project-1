import React from "react";

const Items = ({ todo, onDelete }) => {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl shadow hover:shadow-md transition">
      <span className="text-lg text-gray-700">
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  );
};

export default Items;