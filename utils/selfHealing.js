async function smartClick(page, selectors) {
  for (const selector of selectors) {
    const element = page.locator(selector);
    if ((await element.count()) > 0 && (await element.isVisible())) {
      await element.click();
      return selector;
    }
  }
  throw new Error(`Self-healing failed. None of the locators matched: ${selectors.join(', ')}`);
}

module.exports = { smartClick };