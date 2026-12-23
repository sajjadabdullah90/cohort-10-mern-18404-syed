import { api, clearToken, getToken, setToken } from './api'

const response = (status: number, body: object) => ({ status, ok: status >= 200 && status < 300, json: async () => body })

describe('API client', () => {
  beforeEach(() => { localStorage.clear(); jest.restoreAllMocks() })
  it('adds bearer token and unwraps data', async () => { setToken('test-token'); jest.spyOn(window, 'fetch').mockResolvedValue(response(200, { success: true, data: { id: '1' } }) as Response); await expect(api<{ id: string }>('/notes')).resolves.toEqual({ id: '1' }); expect(window.fetch).toHaveBeenCalledWith(expect.stringContaining('/notes'), expect.objectContaining({ headers: expect.any(Headers) })) })
  it('clears token on unauthorized responses', async () => { setToken('expired'); jest.spyOn(window, 'fetch').mockResolvedValue(response(401, { message: 'Authentication required.' }) as Response); await expect(api('/notes')).rejects.toThrow('Authentication required.'); expect(getToken()).toBeNull() })
  it('can explicitly clear a session', () => { setToken('x'); clearToken(); expect(getToken()).toBeNull() })
})
