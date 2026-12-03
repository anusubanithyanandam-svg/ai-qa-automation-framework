const { smartClick } = require('../utils/selfHealing');

class ChatbotPage {
  constructor(page) {
    this.page = page;
    this.inputBox = page.locator('#user-input');
    this.botAnswer = page.locator('#bot-answer');
    this.submitSelectors = ['#old-submit', '#chat-submit'];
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