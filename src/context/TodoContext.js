import {createContext, useContext} from "react"

// define certain variables / consts to be used in the CONTEXT 

export const TodoContext = createContext({
    todos: [{id: 1, todo: "Wash dishes", completed: false}],
    addTodo: (todo)=>{},
    updateTodo: (id, todo)=>{},
    deleteTodo: (id)=>{},
    toggleComplete: (id)=>{},
    
})

export const TodoProvider = TodoContext.Provider;

//this is a custom HOOK () or func() 
// we can import it in the components 
export const useTodo=()=>{
  // Destructure the live state and functions provided by the Provider
  return useContext(TodoProvider);
}