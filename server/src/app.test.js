import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from './app.js';

describe('application health', () => {
  it('reports that the API is available', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
  it('requires authentication for enrollment', async () => {
    const response = await request(app).post('/api/courses/507f1f77bcf86cd799439011/enrollment');
    expect(response.status).toBe(401);
  });
  it('returns not found for an invalid course identifier', async () => {
    const response = await request(app).get('/api/courses/invalid');
    expect(response.status).toBe(404);
  });
});
