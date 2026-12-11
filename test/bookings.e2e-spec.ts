import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { createTestApp, expectValidationField } from './test-app.js';

describe('Bookings API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createTestApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it('filters by room and date together and returns pagination metadata', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/bookings?room=R301&date=2026-12-10&page=1&limit=1')
      .expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0]).toMatchObject({ room: 'R301', date: '2026-12-10' });
    expect(response.body.meta).toEqual({ page: 1, limit: 1, total: 1, totalPages: 1 });
  });

  it.each([
    ['/v1/bookings?page=0', 'page'],
    ['/v1/bookings?limit=100', 'limit'],
    ['/v1/bookings?room=R999', 'room'],
    ['/v1/bookings?date=2026-02-31', 'date'],
  ])('rejects invalid query %s', async (path, field) => {
    const response = await request(app.getHttpServer()).get(path).expect(400);
    expectValidationField(response.body, field);
  });

  it('rejects an empty search term after trimming', async () => {
    const response = await request(app.getHttpServer()).get('/v1/bookings/search?q=%20%20').expect(400);
    expectValidationField(response.body, 'q');
  });

  it('rejects a booking that ends after 20:00 on create and update', async () => {
    const invalidCreate = await request(app.getHttpServer())
      .post('/v1/bookings')
      .send({ room: 'R301', bookedBy: 'Test User', date: '2026-12-20', startHour: 18, hours: 4 })
      .expect(400);
    expectValidationField(invalidCreate.body, 'hours');

    await request(app.getHttpServer()).patch('/v1/bookings/1').send({ startHour: 19 }).expect(400);
    const unchanged = await request(app.getHttpServer()).get('/v1/bookings/1').expect(200);
    expect(unchanged.body.startHour).toBe(9);
  });

  it('creates, updates, and deletes a booking', async () => {
    const created = await request(app.getHttpServer())
      .post('/v1/bookings')
      .send({ room: 'R402', bookedBy: 'Test User', date: '2026-12-20', startHour: 15, hours: 4 })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(app.getHttpServer())
      .patch(`/v1/bookings/${created.body.id}`)
      .send({ startHour: 14 })
      .expect(200);
    expect(updated.body.startHour).toBe(14);

    await request(app.getHttpServer()).delete(`/v1/bookings/${created.body.id}`).expect(204);
    await request(app.getHttpServer()).get(`/v1/bookings/${created.body.id}`).expect(404);
  });

  it('rejects an empty patch and a non-numeric id', async () => {
    const emptyPatch = await request(app.getHttpServer()).patch('/v1/bookings/3').send({}).expect(400);
    expectValidationField(emptyPatch.body, 'อย่างน้อย 1');
    const invalidId = await request(app.getHttpServer()).get('/v1/bookings/abc').expect(400);
    expect(invalidId.body.statusCode).toBe(400);
  });
});
