import React from "react";
import Items from "./Items";

const List = ({ todos, onDelete }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Your Tasks
      </h2>

      {todos.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          No tasks yet
        </div>
      ) : (
        <div className="space-y-3">
          {todos.map((todo) => (
            <Items
              key={todo.id}
              todo={todo}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default List;