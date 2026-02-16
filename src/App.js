import React from "react";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="max-w-[400px] mx-auto mt-12 font-sans">
      <h1 className="text-2xl font-bold mb-4 text-center">My Todo List</h1>
      <TodoList />
    </div>
  );
}

export default App;
