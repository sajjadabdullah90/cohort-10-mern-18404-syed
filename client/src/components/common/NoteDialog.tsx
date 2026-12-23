import { useState, type FormEvent } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import TextAlign from '@tiptap/extension-text-align'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import { TextStyle } from '@tiptap/extension-text-style'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { X } from 'lucide-react'

type NoteInput = { title: string; content: string; category: string }
type Props = { onClose: () => void; onSave: (note: NoteInput) => Promise<void>; initialNote?: NoteInput }
function Tool({ label, run, active = false }: { label: string; run: () => void; active?: boolean }) { return <button type="button" className={active ? 'editor-tool editor-tool--active' : 'editor-tool'} onMouseDown={event => event.preventDefault()} onClick={run}>{label}</button> }

export default function NoteDialog({ onClose, onSave, initialNote }: Props) {
  const [title, setTitle] = useState(initialNote?.title ?? '')
  const [category, setCategory] = useState(initialNote?.category ?? 'Personal')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const editor = useEditor({ extensions: [StarterKit, Underline, TextStyle, Color, Highlight.configure({ multicolor: true }), Link.configure({ openOnClick: false }), TextAlign.configure({ types: ['heading', 'paragraph'] }), TaskList, TaskItem.configure({ nested: true })], content: initialNote?.content ?? '', editorProps: { attributes: { class: 'rich-editor__content' } } })
  async function submit(event: FormEvent) { event.preventDefault(); if (!title.trim()) return setError('Please enter a title.'); if (!editor || editor.isEmpty) return setError('Please enter some content.'); setSaving(true); try { await onSave({ title: title.trim(), content: editor.getHTML(), category }); onClose() } catch (value) { setError(value instanceof Error ? value.message : 'Could not save note.') } finally { setSaving(false) } }
  const chain = () => editor?.chain().focus()
  return <div className="note-dialog-backdrop"><section className="note-dialog note-dialog--editor" role="dialog" aria-modal="true" aria-labelledby="note-dialog-title"><div className="note-dialog__heading"><div><span className="page-heading__eyebrow">YOUR WORKSPACE</span><h2 id="note-dialog-title">{initialNote ? 'Edit note' : 'Create a note'}</h2><p>Capture and format your thoughts.</p></div><button className="note-dialog__close" type="button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><form className="note-dialog__form" onSubmit={submit}><label className="note-dialog__field"><span>Title</span><input maxLength={100} value={title} onChange={event => setTitle(event.target.value)} required /></label><div className="note-dialog__field"><span>Content</span><div className="editor-toolbar"><Tool label="Bold" run={() => chain()?.toggleBold().run()} active={editor?.isActive('bold')} /><Tool label="Italic" run={() => chain()?.toggleItalic().run()} active={editor?.isActive('italic')} /><Tool label="Underline" run={() => chain()?.toggleUnderline().run()} active={editor?.isActive('underline')} /><Tool label="Strike" run={() => chain()?.toggleStrike().run()} /><Tool label="H1" run={() => chain()?.toggleHeading({ level: 1 }).run()} /><Tool label="H2" run={() => chain()?.toggleHeading({ level: 2 }).run()} /><Tool label="• List" run={() => chain()?.toggleBulletList().run()} /><Tool label="1. List" run={() => chain()?.toggleOrderedList().run()} /><Tool label="Tasks" run={() => chain()?.toggleTaskList().run()} /><Tool label="Quote" run={() => chain()?.toggleBlockquote().run()} /><Tool label="Left" run={() => chain()?.setTextAlign('left').run()} /><Tool label="Center" run={() => chain()?.setTextAlign('center').run()} /><Tool label="Right" run={() => chain()?.setTextAlign('right').run()} /><Tool label="Text color" run={() => chain()?.setColor('#7047eb').run()} /><Tool label="Highlight" run={() => chain()?.toggleHighlight({ color: '#fff1a8' }).run()} /><Tool label="Undo" run={() => chain()?.undo().run()} /><Tool label="Redo" run={() => chain()?.redo().run()} /><Tool label="Clear" run={() => chain()?.clearNodes().unsetAllMarks().run()} /></div><div className="rich-editor"><EditorContent editor={editor} /></div></div><label className="note-dialog__field"><span>Category</span><select value={category} onChange={event => setCategory(event.target.value)}><option>Work</option><option>Personal</option><option>Ideas</option></select></label>{error && <p className="note-dialog__error" role="alert">{error}</p>}<div className="note-dialog__actions"><button className="note-dialog__cancel" type="button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Saving…' : 'Save note'}</button></div></form></section></div>
}
