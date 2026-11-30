const { test, expect } = require('@playwright/test');

test('Day 1: Validate AI response schema, latency, and intent', async ({ request }) => {
  const startTime = Date.now();

  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      prompt: 'What is Page Object Model in Playwright?',
      reply: 'Page Object Model (POM) is a design pattern that improves test maintenance.'
    }
  });

  const latencyMs = Date.now() - startTime;
  const body = await response.json();

  // Type these 3 assertions:
  expect(response.status()).toBe(201);
  expect(latencyMs).toBeLessThan(3000);
  expect(body.reply).toContain('Page Object Model');
});