import { useNotes } from "../Context/NotesContext"
import Message from "./Message"

function FilterBar() {
  const notes=useNotes()

  const allNotes=notes.length
  const completedNotes=notes.filter((note)=>note.completed).length
  const openNotes=allNotes-completedNotes

  if(!allNotes) return <Message><span>ℹ: </span><h2> There is no Notes available now.</h2></Message>

  return (
    <ul className="filterNav">
      <li>All <span>{allNotes}</span></li>
      <li>Completed <span>{completedNotes}</span></li>
      <li>Open <span>{openNotes}</span></li>
    </ul>
  )
}

export default FilterBar
