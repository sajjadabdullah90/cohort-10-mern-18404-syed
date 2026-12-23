import { createContext, useEffect, useState, type ReactNode } from 'react'
import type { Note } from '../types/note'
import { api, getToken } from '../lib/api'
type Input = Pick<Note, 'title' | 'content' | 'category'>
type Updates = Partial<Input & Pick<Note, 'favorite' | 'archived'>>
type Value = { notes: Note[]; loading: boolean; error: string | null; createNote: (input: Input) => Promise<void>; updateNote: (id: string, input: Updates) => Promise<void>; deleteNote: (id: string) => Promise<void> }
const Context = createContext<Value | null>(null)
export function NotesProvider({ children }: { children: ReactNode }) { const [notes, setNotes] = useState<Note[]>([]); const [loading, setLoading] = useState(Boolean(getToken())); const [error, setError] = useState<string | null>(null); useEffect(() => { if (!getToken()) { setLoading(false); return } void (async () => { try { setNotes(await api<Note[]>('/notes')) } catch (value) { setError(value instanceof Error ? value.message : 'Could not load notes.') } finally { setLoading(false) } })() }, []); const createNote = async (input: Input) => { const note = await api<Note>('/notes', { method: 'POST', body: JSON.stringify(input) }); setNotes(current => [note, ...current]) }; const updateNote = async (id: string, input: Updates) => { const note = await api<Note>(`/notes/${id}`, { method: 'PATCH', body: JSON.stringify(input) }); setNotes(current => current.map(item => item.id === id ? note : item)) }; const deleteNote = async (id: string) => { await api(`/notes/${id}`, { method: 'DELETE' }); setNotes(current => current.filter(item => item.id !== id)) }; return <Context.Provider value={{ notes, loading, error, createNote, updateNote, deleteNote }}>{children}</Context.Provider> }
export const NotesContext = Context
