const { test, expect } = require('@playwright/test');
const prompts = require('../data/prompts.json');

for (const item of prompts) {
  test(`AI Guardrail: ${item.scenario}`, async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        prompt: item.prompt,
        reply: item.simulatedReply
      }
    });

    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.reply).toContain(item.expectedKeyword);
  });
}