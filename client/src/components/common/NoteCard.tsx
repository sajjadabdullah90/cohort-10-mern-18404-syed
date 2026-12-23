import { Archive, Star } from 'lucide-react'
import type { Note } from '../../types/note'
function NoteCard({ note, onEdit, onDelete }: { note: Note; onEdit: () => void; onDelete: () => void }) {
 return <article className={'note-card note-card--' + (note.color ?? 'lavender')}>
  <div className="note-card__topline"><span className="note-card__category">{note.category}</span><div className="note-card__icons">{note.favorite && <Star size={15} fill="currentColor" aria-label="Favorite" />}{note.archived && <Archive size={15} aria-label="Archived" />}</div></div>
  <h3>{note.title}</h3><p>{note.content.replace(/<[^>]*>/g, ' ')}</p><div className="note-card__footer"><span>Updated {new Date(note.updatedAt).toLocaleDateString()}</span><span><button className="editor-tool" type="button" onClick={onEdit}>Edit</button><button className="editor-tool" type="button" onClick={onDelete}>Delete</button></span></div>
 </article>
}
export default NoteCard
