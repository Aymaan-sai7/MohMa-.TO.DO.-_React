import { v4 as uuidv4 } from 'uuid';


export default function reducer(currentTodo , action){
    switch (action.type) {
        case "added":{

            let newTodo = {
                id: uuidv4(),
                title: action.payload.newTitle,
                body: "",
                isCompleted: false
            }
            // عملنا الحته دي عشان تعرف تحفظها داخل اللوكال
            const storage = [...currentTodo , newTodo];
                localStorage.setItem("todos" , JSON.stringify(storage))
            return storage
        }
        case "deleted":{
                    const storage = currentTodo.filter((t)=>{
        return t.id !== action.payload.id
        })
                localStorage.setItem("todos" , JSON.stringify(storage))
        return storage
        }
        case "updated":{
            const storage = currentTodo.map((t)=>{
            if(t.id === action.payload.id){
                return {...t , title:action.payload.title, body:action.payload.body}
            }else{
                return t
            }
            })
                localStorage.setItem("todos" , JSON.stringify(storage))
                
            return storage
            
        }
        case "get": {
  return JSON.parse(localStorage.getItem("todos")) || []
}
        case "handelChecked":{
                const storage = currentTodo.map((t)=>{
                    if (t.id === action.payload.id) {
                        return{...t ,isCompleted : !t.isCompleted}
                    }else{
                        return t
                    }
                })
                localStorage.setItem("todos" , JSON.stringify(storage))
                return storage

                
        }
                
        default:{throw Error("unknown action", action.type)}
            }
        return [];
    }