import { useState } from "react";
import { useDispatchNotes } from "../Context/NotesContext";

function AddNewNote() {
  const dispatch=useDispatchNotes()

  const [title,setTitle]=useState("")
  const [desc,setDesc]=useState("")

  const handlung=(e)=>{
    e.preventDefault()
    if(!title || !desc) return null;
    

    const newNote={
      title,
      desc,
      id:Date.now(),
      completed:false,
      createdAt:new Date().toISOString(),
    }

    dispatch({type:"add",payload:newNote})
    setTitle("")
    setDesc("")

    console.log(newNote)
  }

  // const titleHandleChange=(e)=>{
  //   console.log(e.target.value);
  //   setTitle(e.target.value)
  // }

  // const descHandleChange=(e)=>{
  //   console.log(e.target.value);
  //   setDesc(e.target.value)
  // }

  //2 func bala kasif kariye 

  return (

    <div className="note-creator">
      <h2>Add New Note</h2>

      <form className="note-form"  onSubmit={handlung}>
        <input type="text" className="note-title" placeholder="Note title" onChange={(e)=>setTitle(e.target.value)} value={title} />
        <input type="text" className="note-desc" placeholder="Note description" onChange={(e)=>setDesc(e.target.value)} value={desc}/>

        <button type="submit" className="note-submit" >Add New Note</button>
      </form>
    </div>
  )
}

export default AddNewNote
