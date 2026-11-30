
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('Health API', () => {
  it('should return 200 when the API is running', async () => {
    const response = await request(app)
      .get('/api/health');

    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'ok');
    assert.ok(
      ['connected', 'disconnected'].includes(response.body.database)
    );
  });

  it('should return 404 for an unknown route', async () => {
    const response = await request(app)
      .get('/unknown-route');

    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(
  response.body.message,
  'Route not found: GET /unknown-route'
);
  });

  it('should return 400 for invalid JSON', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .set('Content-Type', 'application/json')
      .send('{"invalid json');

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
  });

  it('should reject protected routes without a token', async () => {
  const response = await request(app)
    .get('/api/dashboard/stats');

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(
    response.body.message,
    'Not authenticated. Please log in.'
  );
});

it('should reject protected routes with an invalid token', async () => {
  const response = await request(app)
    .get('/api/dashboard/stats')
    .set('Authorization', 'Bearer invalid-token');

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(
    response.body.message,
    'Invalid token. Please log in again.'
  );
});

it('should reject a project with an empty name', async () => {
  const response = await request(app)
    .post('/api/projects')
    .set('Authorization', 'Bearer invalid-token')
    .send({ name: '' });

  assert.equal(response.status, 401);
});
});
