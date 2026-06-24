import { useNotes } from "../Context/NotesContext"

function NoteHeader({sort,onSort}) {
  const notes=useNotes()
  return (
    <div className="note-header">
      <h2>My Notes ({notes.length})</h2>
      <select value={sort}  onChange={onSort}>
        <option value="latest">sort by the latest notes</option>
        <option value="earliest">sort by the earliest notes</option>
        <option value="completed">sort by the completed notes</option>
      </select>
    </div>
  )
}

export default NoteHeader
