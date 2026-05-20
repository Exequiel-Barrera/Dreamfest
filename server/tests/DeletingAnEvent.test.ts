import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import request from 'supertest'

import { connection } from '../db/index.ts'
import server from '../server.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('Deleting an Event', () => {
  it('can be deleted', async () => {
    const eventBeforeDelete = await connection('events').where('id', 4).first()

    expect(eventBeforeDelete).toBeTruthy()

    const response = await request(server).delete('/api/v1/events/4')

    expect(response.status).toBe(204)

    const eventAfterDelete = await connection('events').where('id', 4).first()

    expect(eventAfterDelete).toBeUndefined()
  })
})