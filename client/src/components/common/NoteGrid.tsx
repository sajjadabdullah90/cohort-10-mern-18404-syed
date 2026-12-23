import type { Note } from '../../types/note'
import NoteCard from './NoteCard'
function NoteGrid({ notes, emptyMessage = 'No notes to show here yet.', onEdit = () => undefined, onDelete = () => undefined, onToggleFavorite = () => undefined, onToggleArchive = () => undefined }: { notes: Note[]; emptyMessage?: string; onEdit?: (note: Note) => void; onDelete?: (note: Note) => void; onToggleFavorite?: (note: Note) => void; onToggleArchive?: (note: Note) => void }) {
 if (!notes.length) return <div className="empty-state">{emptyMessage}</div>
 return <div className="note-grid">{notes.map(note => <NoteCard key={note.id} note={note} onEdit={() => onEdit(note)} onDelete={() => onDelete(note)} onToggleFavorite={() => onToggleFavorite(note)} onToggleArchive={() => onToggleArchive(note)} />)}</div>
}
export default NoteGrid
