import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';import IconButton from '@mui/material/IconButton';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useContext,  } from 'react';
import { TodoContext, usePatch } from '../Contexts/TodoContext';
import { SnackbarContext , useSnackbar } from '../Contexts/SnackbarContext';




export default function Todo({todos , openAlert , openUpdateShow}){

    // const {todo, setTodo}= useContext(TodoContext)
    const {showSnackbar} = useSnackbar()
//or     const {showSnackbar} = useContext(SnackbarContext)

    const {todo , disPatch} = usePatch()

    // function handelChecked(){
    //     const storage = todo.map((t)=>{
    //                 if (t.id === todos.id) {
    //                     return{...t ,isCompleted : !t.isCompleted}
    //                 }else{
    //                     return t
    //                 }
        
    //             })
    //             setTodo(storage)

    //     localStorage.setItem("todos" , JSON.stringify(storage))
                
        
    //     // To get a message based on completion
    //     const updateValue = {...todos , isCompleted:!todos.isCompleted}
    // showSnackbar(updateValue.isCompleted ? "تم إتمام المهمة " : "مهمة غير مكتملة");

        
    // }
        function handelChecked(){
            disPatch({type:"handelChecked" , payload:todos})
        // To get a message based on completion
        const updateValue = {...todos , isCompleted:!todos.isCompleted}
    showSnackbar(updateValue.isCompleted ? "تم إتمام المهمة " : "مهمة غير مكتملة");

    }


    function handelDeleteAlert(){
        openAlert(todos)
    }

    function handelUpdateAlert(){
        openUpdateShow(todos)
    }

    return(
        <>

            <Card className='todo-card' sx={{ minWidth: 275 , backgroundColor:"#105192ff", marginTop:3}}>
                    <Grid container spacing={2} sx={{padding:"10px"}}>
                        <Grid size={8} sx={{textAlign:"right",color:"white",}}>
                            <Typography  variant="h5" style={{fontWeight:"medium", textDecoration:todos.isCompleted?"line-through":"none"}}  >
                            {todos.title}
                            </Typography >
                            <Typography  variant="h6" style={{fontWeight:"light"}} >
                            {todos.body}
                            </Typography >
                        </Grid>
                        <Grid size={4}sx={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>

                                <IconButton className='todo-btn' aria-label="checked" onClick={handelChecked} style={{color: todos.isCompleted?'white':'#8bc34a', backgroundColor: todos.isCompleted?"#8bc34a":"white", border:"solid #8bc34a 3px",}}>
                                    <CheckIcon />
                                </IconButton>
                                <IconButton  className='todo-btn' aria-label="delete" onClick={handelUpdateAlert} style={{color:'#2196f3', backgroundColor:"white", border:"solid #2196f3 3px"}}>
                                    <EditOutlinedIcon />
                                </IconButton>
                                <IconButton  className='todo-btn' aria-label="checked" onClick={handelDeleteAlert} style={{color:'#d32f2f', backgroundColor:"white", border:"solid #d32f2f 3px"}}>
                                    <DeleteOutlinedIcon />
                                </IconButton>

                        </Grid>
                    </Grid>
            </Card>
        </>
    )
}




