import { expect } from 'chai'
import { randomUUID } from 'node:crypto'
import { prisma } from '../src/data/prisma.js'

const runDatabaseTests = process.env.RUN_DB_TESTS === '1';

(runDatabaseTests ? describe : describe.skip)('Prisma MySQL integration', () => {
  const email = `integration-${randomUUID()}@example.com`
  let userId = ''
  let noteId = ''

  after(async () => { if (noteId) await prisma.note.delete({ where: { id: noteId } }); if (userId) await prisma.user.delete({ where: { id: userId } }); await prisma.$disconnect() })
  it('persists users and restricts notes by owner', async () => {
    const user = await prisma.user.create({ data: { email, name: 'Integration User', passwordHash: 'test-hash' } }); userId = user.id
    const note = await prisma.note.create({ data: { ownerId: user.id, title: 'Integration note', content: '<p>Persisted</p>' } }); noteId = note.id
    expect((await prisma.note.findMany({ where: { ownerId: user.id } })).map(item => item.id)).to.include(note.id)
    expect(await prisma.note.findFirst({ where: { id: note.id, ownerId: randomUUID() } })).to.equal(null)
  })
})
