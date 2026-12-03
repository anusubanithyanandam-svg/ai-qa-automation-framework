const { test, expect } = require('@playwright/test');
const path = require('path');
const { ChatbotPage } = require('../pages/ChatbotPage');

test('Verify AI Chatbot reply using Page Object Model', async ({ page }) => {
  const chatPage = new ChatbotPage(page);
  const filePath = 'file://' + path.resolve(__dirname, '../app/chatbot.html');

  await chatPage.goto(filePath);
  await chatPage.sendMessage('Hello AI');

  await expect(chatPage.botAnswer).toBeVisible();
});