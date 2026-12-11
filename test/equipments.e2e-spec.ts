import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { createTestApp, expectValidationField } from './test-app.js';

describe('Equipments API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createTestApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns a paginated list filtered by category', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/equipments?category=camera&page=1&limit=1')
      .expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].category).toBe('camera');
    expect(response.body.meta).toEqual({ page: 1, limit: 1, total: 3, totalPages: 3 });
  });

  it.each([
    ['/v1/equipments?page=0', 'page'],
    ['/v1/equipments?limit=100', 'limit'],
    ['/v1/equipments?category=unknown', 'category'],
    ['/v1/equipments?status=unknown', 'status'],
  ])('rejects invalid query %s', async (path, field) => {
    const response = await request(app.getHttpServer()).get(path).expect(400);
    expectValidationField(response.body, field);
  });

  it('rejects an empty search term after trimming', async () => {
    const response = await request(app.getHttpServer()).get('/v1/equipments/search?q=%20%20').expect(400);
    expectValidationField(response.body, 'q');
  });

  it('reports multiple invalid create fields', async () => {
    const response = await request(app.getHttpServer())
      .post('/v1/equipments')
      .send({ category: 'camera', status: 'available', pricePerDay: -1, year: 2560 })
      .expect(400);
    expectValidationField(response.body, 'name');
    expectValidationField(response.body, 'pricePerDay');
  });

  it('requires repair equipment to have zero daily price on create and update', async () => {
    const invalidCreate = await request(app.getHttpServer())
      .post('/v1/equipments')
      .send({ name: 'Camera D', category: 'camera', status: 'repair', pricePerDay: 100, year: 2564 })
      .expect(400);
    expectValidationField(invalidCreate.body, 'pricePerDay');

    await request(app.getHttpServer()).patch('/v1/equipments/1').send({ status: 'repair' }).expect(400);
    const unchanged = await request(app.getHttpServer()).get('/v1/equipments/1').expect(200);
    expect(unchanged.body.status).toBe('available');
  });

  it('returns 400 for a non-numeric id', async () => {
    const response = await request(app.getHttpServer()).get('/v1/equipments/abc').expect(400);
    expect(response.body.statusCode).toBe(400);
    expect(response.body.message).toContain('numeric string is expected');
  });
});
