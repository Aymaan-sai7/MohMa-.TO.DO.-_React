
import './App.css';
import TodoList from './Components/TodoList';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {  useState } from 'react';
import TodoProvider, { TodoContext } from './Contexts/TodoContext';
import { v4 as uuidv4 } from 'uuid';
import SnackbarAlert from './Components/Snackbar';
import {  SnackbarProvider } from './Contexts/SnackbarContext';

const theme = createTheme({
  typography: {
    fontFamily: ['"Playpen Sans Arabic"', 'sans-serif'].join(','),
  },
  palette: {
    primary: {main:"#303f9f"},
    secondary:{main:"#f50057"},
    thread:{main:"#2e7d32"}
  }
});


const array1 = [
    {
        id:uuidv4(),
        title:"aaaaaaaaa",
        body:"ssssssssssssssss",
            isCompleted: false

    },
    {
        id:uuidv4(),
        title:"aaaaaaaaa",
        body:"ssssssssssssssss",
            isCompleted: false

    },
    {
        id:uuidv4(),
        title:"aaaaaaaaa",
        body:"ssssssssssssssss",
            isCompleted: false
    }
]


function App() {

    const [todo, setTodo] =  useState(array1)

    
  return (
    
    <ThemeProvider theme={theme}>
      <TodoProvider>
      <SnackbarProvider >
      <div className="App" style={{direction:"rtl" ,display:"flex", justifyContent:"center", alignItems:"center",height:"100vh"}}>
        
        {/* <TodoContext.Provider value={{todo , setTodo}}> */}
          <TodoList/>
        {/* </TodoContext.Provider> */}
      </div>
      </SnackbarProvider>
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
