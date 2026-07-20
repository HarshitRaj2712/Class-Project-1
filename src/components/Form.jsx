import { useState } from "react";

const Form = ({ onAddTask }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    onAddTask(task);

    setTask("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 border-2 border-purple-300 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-600"
      />

      <button
        type="submit"
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 rounded-lg transition"
      >
        Add
      </button>
    </form>
  );
};

export default Form;