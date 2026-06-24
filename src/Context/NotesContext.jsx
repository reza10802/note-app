import { createContext, useContext, useReducer } from "react";

function noteReducer(note,{type,payload}){
  switch(type){
    case "add":{
      return [...note,payload]
    }
    case "delete":{
      return note.filter((item)=>item.id!==payload)
    }
    case "complete":{
      return note.map((item)=>item.id===payload?{...item,completed:!item.completed}:item)
      // note.id===noteId?{...note,completed:!note.completed}:note
    }
    default:
      throw new Error("unknown Error "+ type)
  }
}

  const NotesContext=createContext()
  const DispatchContext=createContext()

export function NotesProvider({children}){
  const [notes,dispatch] =useReducer(noteReducer,[])
  return(
    <NotesContext.Provider value={notes}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </NotesContext.Provider>
  )
}
export function useNotes(){
  return useContext(NotesContext)
}

export function useDispatchNotes(){
  return useContext(DispatchContext)
}