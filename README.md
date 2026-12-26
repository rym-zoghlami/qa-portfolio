# Rim Zoghlami: QA Engineer portfolio

**Manual & exploratory · API · Web & mobile automation** · experienced QA engineer in hospitality-tech, energy (Smart Metering & PLC communication networks) and streaming.
ISTQB Foundation · A4Q Selenium Tester (90 %) · Scrum Master

🌐 **Portfolio site:** `https://rym-zoghlami.github.io/qa-portfolio/` · 💼 [LinkedIn](https://www.linkedin.com/in/rim-zoghlami-273997190/) · ✉️ Zoghlamirim18@gmail.com

---

## Case studies
| # | Project | Highlights |
|---|---|---|
| 1 | [Offline-first Android app for hotel staff](https://rym-zoghlami.github.io/qa-portfolio/case-studies/hotel-staff-app.html) | Sole QA on the app · offline queue, session, security and privacy · regression on every build |
| 2 | [Hotel front desk: check-in / check-out (web)](https://rym-zoghlami.github.io/qa-portfolio/case-studies/front-desk.html) | Oversized plan cut down to the **critical cases** (risk-based) · multi-user race conditions |
| 3 | [Smart Metering & PLC networks (energy)](https://rym-zoghlami.github.io/qa-portfolio/case-studies/smart-metering.html) | Validation of smart meters and power-line (PLC) networks · noise injection & dynamic topology test bench · Python / Selenium / Robot Framework regression automation |

*Company work is anonymised: no product names, internal URLs, code, accounts or data.*

## Samples of my QA documents
- [Risk-based test strategy](samples/test-strategy.md)
- [Test cases: offline sync](samples/test-cases-offline-sync.md)
- [Bug reports (real bugs found on public demo apps)](samples/bug-reports.md)

## Automation projects (one repository each, runnable on public demo apps)
| Repository | Stack | What it shows |
|---|---|---|
| [api-testing-postman](https://github.com/rym-zoghlami/api-testing-postman) | Postman + Newman | CRUD, auth, negative and contract tests on a hotel booking API, self-cleaning test data |
| [cypress-e2e-tests](https://github.com/rym-zoghlami/cypress-e2e-tests) | Cypress (JS) | Page objects, fixtures, data-driven negative tests, `cy.session` |
| [smart-metering-plc-tests](https://github.com/rym-zoghlami/smart-metering-plc-tests) | Robot Framework + Pytest + Qt | Energy domain: my own PLC mesh simulator, noise sweep, topology changes, CRC and index checks, mutation check · PLC lab bench configurator GUI (LISNs, attenuators, PLC levels, noise, wiring rules) |
| [robot-framework-tests](https://github.com/rym-zoghlami/robot-framework-tests) | Robot Framework + Selenium + Requests | UI, API and cross-layer price checks on a hotel site, page objects, data-driven boundary tests |
| [bdd-security-tests](https://github.com/rym-zoghlami/bdd-security-tests) | Cucumber (Gherkin) | BDD functional scenarios + OWASP-based security checks, 7 real findings tracked as `@known-issue` |
| [appium-mobile-tests](https://github.com/rym-zoghlami/appium-mobile-tests) | Appium + WebdriverIO (Android) | Page objects, accessibility-id selectors, interruption test, screenshot on failure |
| [playwright-e2e-tests](https://github.com/rym-zoghlami/playwright-e2e-tests) | Playwright + TypeScript + Docker | IoT platform (ThingsBoard): smart-meter telemetry, threshold alarms, API → UI checks, known issue tracked as expected failure |
| [sauce-demo-python](https://github.com/rym-zoghlami/sauce-demo-python) | Selenium + Pytest | Page objects, HTML report |

Each one runs in **GitHub Actions**.

## How I work
- **Risk first.** I rank what can hurt users or the business, and test that first and deepest.
- **Check every layer.** UI, API and data: "the screen says OK" is not proof.
- **Bugs developers can act on.** Steps, expected vs actual, evidence, Front-end/Back-end label, and the root cause when I can find it.
- **Own test data.** Tests create their own `[AUTO]` data and never depend on shared records.
- **AI-assisted QA.** I use AI assistants (Claude Code) to draft test cases from specs, analyse logs and API responses, and script repetitive checks. I review every result and own the conclusions.

## Tools
Playwright · Cypress · Selenium WebDriver · Robot Framework · Appium / WebdriverIO · Postman / Newman · Python · JavaScript · TypeScript · SQL · Git / GitHub · Docker · Jenkins · GitHub Actions · Jira · ClickUp · TestLink · Confluence · adb / Android tooling
