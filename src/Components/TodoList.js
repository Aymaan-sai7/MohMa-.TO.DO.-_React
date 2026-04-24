import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';
import Todo from './Todo';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useContext } from 'react';
import { TodoContext, usePatch } from '../Contexts/TodoContext';
import { useEffect , useMemo,useReducer } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { SnackbarContext , useSnackbar } from '../Contexts/SnackbarContext';
import todosReducer from "../Reducers/todosReducer"
export default function TodoList() {

    const {todo , disPatch} = usePatch()
    const [titleInput , setTitleInput] = useState("")
    const [filterDisplay , setFilterDisplay] = useState("all")
    const [deleteAlert , setDeleteAlert]= useState(false)
    const [valueTodo , setValueTodo] = useState(null)
    const [updateAlert , setUpdateAlert]= useState(false)
    const [updateTodo , setUpdateTodo] = useState({title:"" , body:""})
    const {showSnackbar} = useSnackbar()
    // or     const {showSnackbar} = useContext(SnackbarContext)

    // this is a Reducer
    // const [todo , disPatch] = useReducer(todosReducer , [])

    let todoDisplay = todo || []

    // Filter tasks
        const completed = useMemo(()=>{
  return (todo || []).filter((c)=> c.isCompleted)
}, [todo])

const not_completed = useMemo(()=>{
  return (todo || []).filter((c)=> !c.isCompleted)
}, [todo])
    // =============

    // Specify the task according to the filter
    if(filterDisplay=== "completed"){
        todoDisplay = completed
    }else if(filterDisplay=== "not_completed"){
        todoDisplay = not_completed
    }
    // =========
    // Display All Todos
        const todoJsx = todoDisplay.map((c)=>{
        return(<Todo key={c.id} todos={c} openAlert={openShowAlert} openUpdateShow={openUpdateShowAlert}/>)
    })


    // ============= add todo =>old
// function handelBtn(){
    //     let newTodo = {
    //         id: uuidv4(),
    //         title: titleInput,
    //         body: "",
    //         isCompleted: false
    //     }
    //     // عملنا الحته دي عشان تعرف تحفظها داخل اللوكال
    //     const storage = [...todo , newTodo];
        
    //     setTodo(storage);
    //     localStorage.setItem("todos" , JSON.stringify(storage))
    //     setTitleInput("") 
    //     showSnackbar("تمت الاضافه بنجاح")

    // }
        function handelBtn(){
            disPatch({type:"added", payload:{newTitle:titleInput}})
            setTitleInput("") 
            showSnackbar("تمت الاضافه بنجاح")
        }

        // useEffect(()=>{
        // setTodo(JSON.parse(localStorage.getItem("todos")))
        // }, [])
            useEffect(()=>{
                disPatch({type:"get"})
        }, [])


        function handelDisplay(a){
            let value = a.target.value
            setFilterDisplay(value)
            if (value === "completed") {
                showSnackbar("المهام المنجزه")
            }else if (value === "not_completed") {
                showSnackbar("المهام الغير منجزه")
            }else if(value === "all"){
                showSnackbar("جميع المهام")
            }
            
        }

        useEffect(()=>{
            if(valueTodo){
                setUpdateTodo({
                    id:valueTodo.id,
                    title:valueTodo.title,
                    body:valueTodo.body
                })
            }
        }, [valueTodo])

// handel delete functions to **todo**
    // function handelDeleteConfirm(){
    //     const storage = todo.filter((t)=>{
    //         // if(t.id !== todos.id){
    //         //     return true
    //         // }else{
    //         //     return false
    //         // }
    //     return t.id !== valueTodo.id
    //     })
    //     setTodo(storage)
    //     localStorage.setItem("todos" , JSON.stringify(storage))

    //     setDeleteAlert(false)
    //     showSnackbar("تم الحذف بنجاح")
    // }
        function handelDeleteConfirm(){
            disPatch({type:"deleted", payload:valueTodo})
        setDeleteAlert(false)
        showSnackbar("تم الحذف بنجاح")
    }

    function handleClose(){
        setDeleteAlert(false);
    }
    // We have to make it public so we can reach it in any function **todo**.
    function openShowAlert(todo){
        setDeleteAlert(true)
        setValueTodo(todo)
    }

// handel update functions to **todo**
    function handleUpdata(){
        setUpdateAlert(false)
    }
    // function handelUpdateConfirm(){
    //     const storage = todo.map((t)=>{
    //         if(t.id === valueTodo.id){
    //             return {...t , title:updateTodo.title, body:updateTodo.body}
    //     }else{
    //         return t
    //     }
    //     })
    //     setTodo(storage)
    //         localStorage.setItem("todos" , JSON.stringify(storage))
    //     setUpdateAlert(false)
    //     showSnackbar("تم التعديل بنجاح")
    // }
    function handelUpdateConfirm(){
        disPatch({type:"updated", payload: updateTodo})
        setUpdateAlert(false)
        showSnackbar("تم التعديل بنجاح")
    }

    function openUpdateShowAlert(todos){
    setUpdateAlert(true)
    setValueTodo(todos)
    }

    return (

        <>
            <Dialog
                        style={{direction:"rtl"}}
                        open={deleteAlert}
                        onClose={handleClose}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description"
                    >
                        <DialogTitle id="alert-dialog-title">
                        هل انت متاكد من حذف المهمه
                        </DialogTitle>
                        <DialogContent>
                        <DialogContentText id="alert-dialog-description">لا يمكن استراجاع المهمه بعد حذفها</DialogContentText>
                        </DialogContent>
                        <DialogActions>
                        <Button onClick={()=>setDeleteAlert(false)}>الغاء</Button>
                        <Button onClick={handelDeleteConfirm} autoFocus>
                            حذف
                        </Button>
                        </DialogActions>
            </Dialog>
            
            <Dialog
                style={{direction:"rtl"}}
                open={updateAlert}
                onClose={handleUpdata}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                تعديل المهمه
                </DialogTitle>
                <DialogContent>
                    <TextField value={updateTodo.title} onChange={(e)=>{
                        setUpdateTodo({...updateTodo, title: e.target.value})
                    }} autoFocus required margin="dense" id="name" name="title" label="عنوان" type="text" fullWidth variant="standard"/>
                    <TextField value={updateTodo.body} onChange={(e)=>{
                        setUpdateTodo({...updateTodo, body: e.target.value})
                    }} autoFocus required margin="dense" id="name" name="body" label="التفاصيل" type="text" fullWidth variant="standard"/>      
                </DialogContent>

                <DialogActions>
                <Button onClick={()=>setUpdateAlert(false)}>الغاء</Button>
                <Button onClick={handelUpdateConfirm} autoFocus>
                    تعديل
                </Button>
                </DialogActions>
            </Dialog>

            <Container maxWidth="sm">
                <Card sx={{ minWidth: 275 }} style={{maxHeight:"80%", overflow:"scroll"}}>
                <Typography variant="h2" gutterBottom sx={{fontWeight:"bold"}} >
                المهام
                <Divider />
                </Typography >
                {/* Group buttons */}
                <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                '& > *': {
                m: 1,
                },
            }}
            >
            <ButtonGroup style={{direction:"ltr"}} variant="outlined" onClick={handelDisplay} value={filterDisplay} aria-label="Basic button group">
                <Button value="not_completed" color='secondary'>لم ينجز</Button>
                <Button value="completed" color='thread'>منجز</Button>
                <Button value='all'>الكل</Button>
            </ButtonGroup>
            </Box>
            {/* =====Group buttons===== */}

            {/* TODoS */}
            {todoJsx}
            {/* ========TODoS====== */}

            <Grid container spacing={2}>
                <Grid size={9}>
                                            <Box
                        component="form"
                        sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                        noValidate
                        autoComplete="off"
                        >
                        <div>
                            <TextField label="مهمة"  value={titleInput} onChange={(e)=>setTitleInput(e.target.value)} style={{width:"100%"}} id="outlined-size-normal" />
                        </div>
                        </Box>
                </Grid>
                <Grid size={3}>

                    <Button variant="contained" value={todo} onClick={handelBtn} style={{width:"100%",height:"70%", marginTop:"10px",}} disabled={titleInput.length===0}>Contained</Button>
                </Grid>
            </Grid>





            </Card>
            </Container>
        </>
    );
}

