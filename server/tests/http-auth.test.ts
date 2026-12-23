import { expect } from 'chai'
import { once } from 'node:events'
import { app } from '../src/app.js'

describe('HTTP authentication boundaries', () => {
  let server: ReturnType<typeof app.listen>
  let baseUrl = ''
  before(async () => { server = app.listen(0); await once(server, 'listening'); const address = server.address(); if (!address || typeof address === 'string') throw new Error('Test server did not start'); baseUrl = `http://127.0.0.1:${address.port}` })
  after(() => new Promise<void>(resolve => server.close(() => resolve())))
  it('rejects notes access without a bearer token', async () => { const response = await fetch(`${baseUrl}/api/notes`); expect(response.status).to.equal(401); expect((await response.json()).message).to.equal('Authentication required.') })
  it('rejects invalid signup input before database access', async () => { const response = await fetch(`${baseUrl}/api/auth/signup`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'invalid', password: 'short' }) }); expect(response.status).to.equal(400) })
})
