import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });
test.describe.configure({ mode: 'parallel' });

test('GET /posts/1 returns post 1 with the expected field types', async ({ request }) => {
  const response = await request.get('/posts/1');
  expect(response.status()).toBe(200);

  const post = await response.json();
  expect(post).toMatchObject({
    id: expect.any(Number),
    userId: expect.any(Number),
    title: expect.any(String),
    body: expect.any(String),
  });
  expect(post.id).toBe(1);
});

test('POST /posts echoes the submitted fields', async ({ request }) => {
  const payload = {
    title: 'Sample post',
    body: 'Sample post content',
    userId: 1,
  };

  const response = await request.post('/posts', { data: payload });
  expect(response.status()).toBe(201);

  const post = await response.json();
  expect(post).toMatchObject(payload);
});
