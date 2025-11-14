import { useState, useEffect } from "react";
import "./App.css";
import { TodoProvider } from "./context/TodoContext";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";
import ProgressBar from "./components/ProgressBar";

function App() {
  //live state - dynamic
  const [todos, setTodos] = useState([]);

  // const [percentageCompletion, setPercentage] = useState(75);
  //functions
  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    //filter method - returns those todos , whose ID aint == passed ID
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // completed : true / false
  // toggle --> acts as a switch, where we can strike out tasks and undo

  //prev ==> MEANS => current value of TODO list
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  //logic--- progress percentage

  const completedTasks = todos.filter((todo) => todo.completed).length;

  const percentageCompletion= completedTasks > 0
    ? Math.round((completedTasks / todos?.length)*100 )
    : 0;

    

  // console.log(showPercentage(),"%")

  // 2 useEffect() blocks for local storage / avoid data loss during page refresh

  // (i).save todos[] to local storage , each time its modifed
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  });

  //  (ii) access data from local storage , runs only ONCE , during mounting
  useEffect(() => {
    const StoredTodoItems = JSON.parse(localStorage.getItem("todos"));

    if (StoredTodoItems && StoredTodoItems.length > 0)
      setTodos(StoredTodoItems);
  }, []);

  //  < reset button >
  

  return (
    <>
      <TodoProvider
        value={{
          addTodo,
          updateTodo,
          deleteTodo,
          toggleComplete,
        }}
      >
        <div className="bg-[#172842] min-h-screen py-8">
          <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
            <h2 className="text-2xl font-bold text-center mb-8 mt-2">
              {" "}
              Create and Manage your todos !! :D{" "}
            </h2>

            <div className="mb-4 p-1">
              <ProgressBar value={percentageCompletion} />
            </div>

            <div className="mb-4">
              <TodoForm />
            </div>

            <div className="flex flex-wrap gap-y-3">
              {/*Loop and Add TodoItem here */}
              {todos.map((todo) => (
                <div key={todo.id} className="w-full">
                  <TodoItem todo={todo} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </TodoProvider>
    </>
  );
}

export default App;
