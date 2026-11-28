import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app';

// These tests deliberately avoid the database: they cover the health
// endpoint, the 404 handler and the Zod validation middleware, all of
// which run before any Prisma query. Run them with:
//   npm test
// (Prisma client must be generated first: `npm run prisma:generate`.)
// Database-backed endpoint tests need a live MySQL (see README).

const app = createApp();

describe('health', () => {
  it('GET /api/health returns ok without a database', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.service, 'trelloban-api');
  });
});

describe('routing', () => {
  it('unknown route returns 404 JSON', async () => {
    const res = await request(app).get('/api/does-not-exist');
    assert.equal(res.status, 404);
    assert.match(res.body.message, /Route not found/);
  });
});

describe('validation (no database needed)', () => {
  it('POST /api/lists/:listId/cards without a title returns 400', async () => {
    const res = await request(app)
      .post('/api/lists/list-1/cards')
      .send({ description: 'no title' });
    assert.equal(res.status, 400);
  });

  it('PATCH /api/cards/reorder without required fields returns 400', async () => {
    const res = await request(app).patch('/api/cards/reorder').send({});
    assert.equal(res.status, 400);
  });

  it('POST /api/labels without required fields returns 400', async () => {
    const res = await request(app)
      .post('/api/labels')
      .send({ name: 'only a name' });
    assert.equal(res.status, 400);
  });
});
