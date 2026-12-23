const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'
const TOKEN_KEY = 'cohort-10-auth-token'
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> { const headers = new Headers(options.headers); headers.set('content-type', 'application/json'); const token = getToken(); if (token) headers.set('authorization', `Bearer ${token}`); const response = await fetch(`${API_URL}${path}`, { ...options, headers }); const body = await response.json().catch(() => null) as { data?: T; message?: string } | null; if (response.status === 401) clearToken(); if (!response.ok) throw new Error(body?.message ?? 'Request failed.'); return (body?.data ?? body) as T }
