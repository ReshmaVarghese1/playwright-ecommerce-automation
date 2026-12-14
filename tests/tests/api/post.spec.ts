import { test, expect } from '@playwright/test';
test('create post', async ({ request }) => {
  const response = await request.post('/api/searchProduct', {
   headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: 'search_product=top'
  });
  expect(response.status()).toBe(200);
}); 