import { useDispatchNotes, useNotes } from "../Context/NotesContext"

function NoteList({sort}) {
  const notes=useNotes()

  let sortedNotes=notes

// [...notes] ye clone  hast bara mutate nashoda chon sort mutate mikone
//mishod ba slice ham clone kard vali pichidegi ba destructer miad payeen


  if(sort==="latest")
    sortedNotes=[...notes].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt)
  )

  if(sort==="earliest")
    sortedNotes=[...notes].sort((a,b)=>new Date(b.createdAt)- new Date(a.createdAt)
  )

  if(sort==="completed")
    sortedNotes=[...notes].sort((a,b)=>Number(a.completed)-Number(b.completed)
    ,console.log(notes)
  )



  return (
    <div className="note-list">
      {sortedNotes.map((note)=>(
        <NoteItem key={note.id} note={note}/>
      ))}
    </div>
  )
}

export default NoteList

function NoteItem({note}){
  const dispatch=useDispatchNotes()

  const options={
    year:"numeric",
    month:"long",
    day:"numeric",
  }

  return <div className="note-item">
  <div className="note-item-header">
    <div className={`note-title ${note.completed===true?"complete":""}`}>
      <p className="title  child">{note.title}</p>
      <p className="desc child">{note.desc}</p>
    </div>
    <div className="actions">
      <button className="note-btn" onClick={()=>dispatch({type:"delete",payload:note.id})}>❌</button>
      <input onChange={()=>dispatch({type:"complete",payload:note.id})} value={note.id} type="checkbox" className="note-input"/>
    </div>
  </div>
  <div className="note-item-footer">
    {new Date(note.createdAt).toLocaleDateString("en-US",options)}
  </div>
  </div>
}