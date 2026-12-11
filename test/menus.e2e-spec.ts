import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { createTestApp, expectValidationField } from './test-app.js';

describe('Menus API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createTestApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns a paginated list filtered by category', async () => {
    const response = await request(app.getHttpServer())
      .get('/v1/menus?category=noodle&page=1&limit=2')
      .expect(200);

    expect(response.body.data).toHaveLength(2);
    expect(response.body.data.every((menu: { category: string }) => menu.category === 'noodle')).toBe(true);
    expect(response.body.meta).toEqual({ page: 1, limit: 2, total: 3, totalPages: 2 });
  });

  it.each([
    ['/v1/menus?page=0', 'page'],
    ['/v1/menus?limit=100', 'limit'],
    ['/v1/menus?category=unknown', 'category'],
  ])('rejects invalid query %s', async (path, field) => {
    const response = await request(app.getHttpServer()).get(path).expect(400);
    expectValidationField(response.body, field);
  });

  it('applies maxPrice=0 instead of ignoring the filter', async () => {
    const response = await request(app.getHttpServer()).get('/v1/menus?maxPrice=0').expect(200);
    expect(response.body.data).toEqual([]);
    expect(response.body.meta.total).toBe(0);
  });

  it('rejects drink or dessert with nonzero spicy level on create and update', async () => {
    const invalidCreate = await request(app.getHttpServer())
      .post('/v1/menus')
      .send({ name: 'Iced tea', shop: 'Cafe', category: 'drink', maxPrice: 40, spicyLevel: 1 })
      .expect(400);
    expectValidationField(invalidCreate.body, 'spicyLevel');

    await request(app.getHttpServer()).patch('/v1/menus/1').send({ category: 'drink' }).expect(400);
    const unchanged = await request(app.getHttpServer()).get('/v1/menus/1').expect(200);
    expect(unchanged.body.category).toBe('noodle');
  });

  it('creates, updates, and deletes a menu', async () => {
    const created = await request(app.getHttpServer())
      .post('/v1/menus')
      .send({ name: 'Mango juice', shop: 'Cafe', category: 'drink', maxPrice: 45, spicyLevel: 0 })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(app.getHttpServer())
      .patch(`/v1/menus/${created.body.id}`)
      .send({ maxPrice: 50 })
      .expect(200);
    expect(updated.body.maxPrice).toBe(50);

    await request(app.getHttpServer()).delete(`/v1/menus/${created.body.id}`).expect(200);
    await request(app.getHttpServer()).get(`/v1/menus/${created.body.id}`).expect(404);
  });

  it('rejects an empty patch and a non-numeric id', async () => {
    const emptyPatch = await request(app.getHttpServer()).patch('/v1/menus/3').send({}).expect(400);
    expectValidationField(emptyPatch.body, 'อย่างน้อย 1');
    const invalidId = await request(app.getHttpServer()).get('/v1/menus/abc').expect(400);
    expect(invalidId.body.statusCode).toBe(400);
  });
});
