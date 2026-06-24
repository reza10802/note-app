import { useState } from "react"
import AddNewNote from "./components/AddNewNote"
import NoteList from "./components/NoteList"
import "./index.css"
import FilterBar from "./components/FilterBar"
import NoteHeader from "./components/NoteHeader"
import { NotesProvider } from "./Context/NotesContext"


function App() {
  //replaced with useReducer
  // const [notes,setNotes]=useState([])
  const [sort,setSort]=useState("latest")



  // const handleAddNote=(newNote)=>{
  //   // setNotes((prevNotes)=>{
  //   //   console.log('Previous notes:', prevNotes);
  //   //   return [...prevNotes,newNote]

  //   // }
    
    
  //   // )
  //   dispatch({type:"add",payload:newNote})
  // }

  // const handleComplete=(note)=>{

  //   //ravaesh behtar
  //   const noteId=Number(note.target.value)
  //   dispatch({type:"complete",payload:noteId})

  //   //replaced with useReducer
  //   // setNotes((prevNotes)=>
  //   //   prevNotes.map((note)=>
  //   //     note.id===noteId?{...note,completed:!note.completed}:note
  //   //   )
  //   // )

  //   //ravesh 2(kami ghadimi)
  // //   const newNote=notes.map((note)=>(
  // //     note.id===noteId?{...note,completed:!note.completed}:note
  // //   ))
  // //   setNotes(newNote)
  // }

  // const handleDeleteNote=(id)=>{
  //   // {console.log(id)}
  //   // const filterNotes=notes.filter((e)=>e.id!==id)
  //   // setNotes(filterNotes)
  //   dispatch({type:"delete",payload:id})
  // }

  return (
    <NotesProvider>
      <div className="container">
        <NoteHeader sort={sort} onSort={(e)=>{return setSort(e.target.value)}} />
        <div className="note-app">
          <AddNewNote />
          <div className="note-results">
            <FilterBar />
            <NoteList sort={sort}/>
          </div>
        </div>
      </div>
    </NotesProvider>
  )
}

export default App
