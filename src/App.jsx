import { useState } from "react";
import Form from "./components/Form";
import List from "./components/List";

const App = () => {
  const [todos, setTodos] = useState([]);

  const addTask = (task) => {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-10">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
          📝 Todo App
        </h1>

        <Form onAddTask={addTask} />

        <List todos={todos} onDelete={deleteTask} />
      </div>
    </div>
  );
};

export default App;