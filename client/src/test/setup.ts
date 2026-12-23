import '@testing-library/jest-dom'
Object.defineProperty(window, 'fetch', { writable: true, value: jest.fn() })
class TestResponse { value: string; status: number; ok: boolean; constructor(value: string, status: number) { this.value = value; this.status = status; this.ok = status >= 200 && status < 300 } async json() { return JSON.parse(this.value) } }
Object.assign(globalThis, { Response: TestResponse })
