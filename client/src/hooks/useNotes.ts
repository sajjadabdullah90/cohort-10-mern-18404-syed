import { useContext } from 'react'; import { NotesContext } from '../context/NotesContext'
export function useNotes(){const value=useContext(NotesContext);if(!value)throw new Error('useNotes must be used inside a NotesProvider');return value}
