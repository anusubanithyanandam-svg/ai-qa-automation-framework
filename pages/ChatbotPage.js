const { smartClick } = require('../utils/selfHealing');

class ChatbotPage {
  constructor(page) {
    this.page = page;
    this.inputBox = page.locator('#chat-input');
    this.botAnswer = page.locator('#chat-reply');
    this.submitSelectors = ['#old-broken-send-btn', '#send-btn', 'button[type="submit"]'];
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async sendMessage(promptText) {
    await this.inputBox.fill(promptText);
    await smartClick(this.page, this.submitSelectors);
  }
}

module.exports = { ChatbotPage };