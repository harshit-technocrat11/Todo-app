import { useState } from "react";
import { useTodo } from "../context/TodoContext";

//pass prop
//this returns the structure of a single todo item
export function TodoItem({todo}){

    //Local states 

    // When true, the input == editable; when false == input locked.
    const [isTodoEditable, setIsTodoEditable] =useState(true);

    // text currently displayed in the <input> is stored in todomsg   --> passed via props as   =>> todo.todo

    // --> is updated by the user via onChange.
    const [todomsg, setTodomsg] = useState(todo?.todo);
  

// -----------------------------------------
    //global CRUD functions - from Context
    const {updateTodo, deleteTodo , toggleComplete} = useTodo();

    const editTodo = ()=>{
        updateTodo(todo?.id, {...todo, todo: todomsg })
        setIsTodoEditable(false)
    }
    const toggleCompleted = ()=>{
        toggleComplete(todo?.id)
    }

    return (
      // conditional rendering-- for COLOR
      <div
        className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
          todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
        }`}
      >
        {/* todo checkbox */}
        <input
          type="checkbox"
          className="cursor-pointer"
          checked={todo.completed}
          onChange={toggleCompleted}
        />

        {/* Todo - Display*/}
        <input
          type="text"
          className={`border outline-none w-full bg-transparent rounded-lg ${
            isTodoEditable ? "border-black/10 px-2" : "border-transparent"
          } ${todo.completed ? "line-through" : ""}`}
          value={todomsg}
          onChange={(e) => setTodomsg(e.target.value)}
          readOnly={!isTodoEditable}
        />

        {/* edit , save button */}
        <button
          className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
          onClick={() => {
            // precheck - if already completed
            if (todo?.completed) return;

            if (isTodoEditable) {
              editTodo(); 
            //   this sends Todomsg to --> global --> UpdateTodo() function
            } else {
              //false to true
              setIsTodoEditable((prev) => !prev);
            }
          }}
          disabled={todo.completed}
        >
          {isTodoEditable ? "📁" : "🖋️"}
        </button>

        {/* delete button  */}
        <button 
          onClick={() =>{ 
            deleteTodo(todo.id)
            
          }}
          className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50  hover:bg-gray-100 shrink-0"
        >
          ❌
        </button>
      </div>
    );
}