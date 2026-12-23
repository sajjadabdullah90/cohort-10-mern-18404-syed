import { Archive, Star } from 'lucide-react'
import type { Note } from '../../types/note'
function NoteCard({ note, onEdit, onDelete, onToggleFavorite, onToggleArchive }: { note: Note; onEdit: () => void; onDelete: () => void; onToggleFavorite?: () => void; onToggleArchive?: () => void }) {
 return <article className={'note-card note-card--' + (note.color ?? 'lavender')}>
  <div className="note-card__topline"><span className="note-card__category">{note.category}</span><div className="note-card__icons"><button className="editor-tool" type="button" onClick={onToggleFavorite} aria-label={note.favorite?'Remove favorite':'Add favorite'}><Star size={15} fill={note.favorite?'currentColor':'none'} /></button><button className="editor-tool" type="button" onClick={onToggleArchive} aria-label={note.archived?'Unarchive note':'Archive note'}><Archive size={15} /></button></div></div>
  <h3>{note.title}</h3><p>{note.content.replace(/<[^>]*>/g, ' ')}</p><div className="note-card__footer"><span>Updated {new Date(note.updatedAt).toLocaleDateString()}</span><span><button className="editor-tool" type="button" onClick={onEdit}>Edit</button><button className="editor-tool" type="button" onClick={onDelete}>Delete</button></span></div>
 </article>
}
export default NoteCard
