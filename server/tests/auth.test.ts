import { expect } from 'chai'
import { hashPassword, readToken, revokeToken, signToken, verifyPassword } from '../src/utils/auth.js'

describe('authentication primitives', () => {
  it('hashes passwords and verifies only the original password', async () => {
    const stored = await hashPassword('correct horse battery staple')
    expect(stored).to.not.include('correct horse')
    expect(await verifyPassword('correct horse battery staple', stored)).to.equal(true)
    expect(await verifyPassword('wrong password', stored)).to.equal(false)
  })

  it('creates a valid token and rejects tampering', () => {
    const token = signToken('user-123')
    expect(readToken(token)).to.equal('user-123')
    expect(readToken(`${token}tampered`)).to.equal(null)
  })

  it('revokes a token during logout', () => {
    const token = signToken('logout-user')
    revokeToken(token)
    expect(readToken(token)).to.equal(null)
  })
})
