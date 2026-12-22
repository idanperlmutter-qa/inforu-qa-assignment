# Inforu QA automation assignment

This suite covers login and checkout on [Swag Labs](https://www.saucedemo.com) and post retrieval and creation on [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Technology stack

TypeScript, Playwright Test, Chromium, Node.js and npm.

## Prerequisites

Use a supported Node.js LTS release with npm and a system that can run Chromium. Installation requires access to the npm registry and Playwright browser downloads. The tests require network access to both sites.

## Installation and execution

Run these commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies and run the Chromium installation script. |
| `npx playwright test` | Run all six tests. |
| `npx playwright test --workers=4` | Run the suite with up to four parallel workers. |
| `npx playwright show-report` | Open the latest HTML report. |

## Project structure

- `config/test-data.ts` holds demo credentials and negative login cases.
- `pages/` contains the login, inventory, cart and checkout page objects.
- `tests/` contains `login.spec.ts`, `purchase.spec.ts` and `api.spec.ts`.
- `playwright.config.ts` defines the UI base URL, browser and reporting settings.

## Test coverage

| Test | Expected behavior |
| --- | --- |
| UI – Valid login | The Products heading is visible. |
| UI – Locked-out user | The exact account lockout message appears. |
| UI – Empty username | The exact username-required message appears. |
| UI – Purchase | Prices sort numerically from low to high. The cart badge shows 2, the cart contains exactly the two lowest-priced products and checkout displays “Thank you for your order!” |
| API – `GET /posts/1` | Returns HTTP 200, numeric `id` and `userId`, string `title` and `body`, and an `id` of 1. |
| API – `POST /posts` | Returns HTTP 201 and echoes the submitted `title`, `body` and `userId`. |

## Design decisions

- The Page Object Model keeps UI actions and locators together. Page objects use roles, placeholders and `data-test` attributes. Web-first assertions retry until the expected UI state appears or the assertion times out.
- Each negative login case generates a separate test. Credentials and base URLs stay outside test bodies. The API spec overrides the UI base URL only for that file.
- The purchase test compares displayed prices with a numerically sorted copy, then selects the first two products by their displayed names.
- Tests use isolated Playwright fixtures and share no mutable state, so they can run independently in parallel. API tests use the built-in `request` fixture.
- Playwright captures screenshots and retains traces on UI test failures.

## Validation status and known limitations

TypeScript validation passed, and Playwright discovered all six tests. The cloud environment blocked the Chromium download during `npm install`, so installation did not complete. Live UI execution and a full parallel run remain unverified.

Both API tests failed during DNS resolution (`EAI_AGAIN`) before receiving HTTP responses. The response assertions did not run.

## Next steps with more time

- Validate all six tests in an unrestricted environment, including a four-worker run.
- Reuse authentication state for the purchase flow.
- Introduce custom fixtures for page objects.
- Add a GitHub Actions workflow to run the suite.

## Time spent

Actual elapsed working time was not accurately tracked.
