import { createContext , useState, useContext } from "react";
import SnackbarAlert from "../Components/Snackbar";


    


export const SnackbarContext = createContext({})

export const SnackbarProvider = ({children})=>{

    const [open, setOpen] = useState(false);
    const [message,setMessage] = useState("")

    function showSnackbar(message){
        setMessage(message)
        setOpen(true)
        setTimeout(() => {
        setOpen(false)
        }, 2000);
    }
    return(
    <SnackbarContext.Provider value={{showSnackbar}}>
        <SnackbarAlert message={message} open={open}/>
        {children}
    </SnackbarContext.Provider>
    )

}


    export const useSnackbar = ()=>{
        return useContext(SnackbarContext)
    }

