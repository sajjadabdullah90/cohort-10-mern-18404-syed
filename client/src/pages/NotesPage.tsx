import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeading from '../components/common/PageHeading'
import NoteDialog from '../components/common/NoteDialog'
import NoteGrid from '../components/common/NoteGrid'
import { useNotes } from '../hooks/useNotes'

function NotesPage() {
 const [query,setQuery] = useState('')
 const [category,setCategory] = useState('All')
 const [editing, setEditing] = useState<import('../types/note').Note | null>(null)
 const { notes: allNotes, createNote, updateNote, deleteNote, loading, error } = useNotes()
 const notes = useMemo(() => allNotes.filter(note => !note.archived && (note.title + ' ' + note.content).toLowerCase().includes(query.toLowerCase()) && (category === 'All' || note.category === category)),[allNotes,query,category])

 return <div className="page">
  <PageHeading eyebrow="YOUR COLLECTION" title="All notes" description="Everything you've captured, organized in one place." action={<button className="primary-button" type="button" onClick={() => setEditing({id:'',title:'',content:'',category:'Personal',updatedAt:'',favorite:false,archived:false})}>+ New note</button>} />
  <div className="list-toolbar"><label className="list-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a note..." aria-label="Find a note"/></label><div className="filter-tabs" aria-label="Filter by category">{['All','Work','Personal','Ideas'].map(item => <button key={item} type="button" aria-pressed={category === item} className={category === item ? 'filter-tab filter-tab--active' : 'filter-tab'} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
  {error && <p role="alert" className="note-dialog__error">{error}</p>}{loading ? <p className="empty-state">Loading your notes…</p> : <><div className="results-caption">{notes.length} {notes.length === 1 ? 'note' : 'notes'}</div><NoteGrid notes={notes} onEdit={setEditing} onDelete={note => { if(window.confirm('Delete this note?')) void deleteNote(note.id) }} onToggleFavorite={note => void updateNote(note.id,{favorite:!note.favorite})} onToggleArchive={note => void updateNote(note.id,{archived:!note.archived})} emptyMessage="No notes match your search. Try another keyword or category."/></>}
  {editing && <NoteDialog initialNote={editing.id ? editing : undefined} onClose={() => setEditing(null)} onSave={editing.id ? input => updateNote(editing.id, input) : createNote} />}
 </div>
}
export default NotesPage
