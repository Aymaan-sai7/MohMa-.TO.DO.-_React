import { createContext , useContext, useReducer } from "react";
import todosReducer from "../Reducers/todosReducer"
export let TodoContext = createContext([])
const TodoProvider = ({children})=>{
const [todo , TodoDisPatch] = useReducer(todosReducer , [])
    return(
        <TodoContext.Provider value={{todo:todo , disPatch : TodoDisPatch}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoProvider

export const usePatch = ()=>{
    return useContext(TodoContext)
}