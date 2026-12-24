const request = require('supertest');
const app = require('../src/app');

test('health check responds', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('healthy');
});

test('create, pay, read, delete', async () => {
  const made = await request(app).post('/api/utang').send({ customer: 'Ana', amount: 100 });
  expect(made.status).toBe(201);
  const url = `/api/utang/${made.body.id}`;
  const paid = await request(app).put(`${url}/pay`).send({ amount: 30 });
  expect(paid.body.balance).toBe(70);
  expect((await request(app).get(url)).status).toBe(200);
  expect((await request(app).delete(url)).status).toBe(204);
  expect((await request(app).get(url)).status).toBe(404);
});

test('rejects bad input', async () => {
  const res = await request(app).post('/api/utang').send({ customer: '' });
  expect(res.status).toBe(400);
});
