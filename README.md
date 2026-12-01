# AI-Assisted QA & LLM Guardrail Automation Framework

![Playwright CI](https://github.com/anusubanithyanandam-svg/ai-qa-automation-framework/actions/workflows/playwright.yml/badge.svg)

An end-to-end UI and API test automation framework built with **Playwright** and **JavaScript** to validate non-deterministic AI chatbot responses, security guardrails, latency SLAs, and self-healing UI workflows.

---

### Key Features Implemented

* **Non-Deterministic AI Response Validation (`tests/ai-response.spec.js`):** Verifies HTTP status codes, semantic intent keywords (`toContain`), and response latency SLAs (`< 3000ms`).
* **Data-Driven LLM Guardrail Suite (`data/prompts.json` & `tests/ai-guardrails.spec.js`):** Iterates across normal queries, out-of-scope hallucination scenarios, and prompt injection attacks using a scalable `for...of` test pattern.
* **Self-Healing Locator Engine (`utils/selfHealing.js`):** Custom `smartClick()` wrapper that evaluates prioritized backup selectors (`count() > 0 && isVisible()`) to prevent flaky failures when primary DOM attributes change.
* **Interactive AI Support UI Testing (`app/chatbot.html` & `tests/ai-chatbot-ui.spec.js`):** Validates end-to-end browser interactions, fallback messages, and visible chat rendering.
* **Automated CI/CD Pipeline (`.github/workflows/playwright.yml`):** Executes the full test suite on every push/PR in GitHub Actions with HTML report artifact uploads.

---

### Project Structure

```text
ai-qa-automation-framework/
├── .github/workflows/playwright.yml   # GitHub Actions CI pipeline
├── app/chatbot.html                   # Interactive AI Banking Support UI
├── data/prompts.json                  # Data-driven guardrail test dataset
├── tests/
│   ├── ai-response.spec.js            # API latency & intent validation
│   ├── ai-guardrails.spec.js          # Hallucination & prompt injection suite
│   └── ai-chatbot-ui.spec.js          # End-to-end UI + self-healing test
├── utils/selfHealing.js               # Reusable smartClick fallback helper
└── package.json