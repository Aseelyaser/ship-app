---
name: playwright-local
description: Add one positive Playwright feature test for this SvelteKit project using its existing page-object style.
---

# Playwright Local

Use this skill when the user invokes `/playwright ...` or asks to add a Playwright test for a new feature or flow in this repository.

## Required outcome

Add exactly one positive happy-path test for the requested feature. Follow the existing test and page-object conventions; do not generate a full test suite unless the user explicitly asks for more cases.

## Workflow

1. Read the requested feature name and inspect the relevant SvelteKit route, controls, validation, and API behavior.
2. Inspect existing files under `playwright/tests/`, `playwright/pages/`, and `playwright/clients/` before editing. Reuse existing page objects and API clients when they fit.
3. If the feature needs a new page object or locator abstraction, add it under `playwright/pages/`. Keep locators as page-object getters and interactions as page-object methods, matching the existing `RegisterPage` and `HomePage` style.
4. If the feature needs API setup or preparation, add a focused client under `playwright/clients/`. Use `page.request` (or the request context provided by the test) so Playwright manages cookies and the API session is shared with the browser context.
5. Add one test under `playwright/tests/<feature>.spec.ts`. Use `test` and `expect` from `@playwright/test`, descriptive data, the configured `baseURL`, and explicit success assertions.
6. Keep the test positive: valid inputs, successful submission, and the expected destination or success state. Do not add negative, boundary, or parameterized cases unless requested.
7. Run the focused test with the project’s Node 22 runtime when available:

   ```bash
   PATH="$HOME/.local/ship-node22/bin:$PATH" npx playwright test --config=playwright/playwright.config.ts <test-file> --workers=1 --reporter=line
   ```

   If that runtime is unavailable, report the runtime issue rather than silently changing dependencies or configurations.
8. Remove generated `test-results/` and `playwright-report/` artifacts after verification unless the user asks to keep them.

## Local conventions

- Tests live in `playwright/tests/`; page objects live in `playwright/pages/`.
- API clients live in `playwright/clients/` and should represent business capabilities or API resources, not test-specific helper blobs.
- The configured browser is Chromium and the application base URL is `http://localhost:3000`.
- Prefer `data-testid` locators already used by the application and page objects. Do not introduce brittle CSS or positional selectors when a semantic or test-id locator exists.
- Preserve the existing `RegisterPage`/`HomePage` design: constructor receives `Page`, locator properties are getters, and interactions are methods.
- Use API calls for preparation steps that are not part of the behavior under test. For example, authenticate through an `AuthClient` API call in a shipment-creation test instead of exercising the login UI when login already has its own UI test.
- Prefer stateless static client methods that receive `page.request` explicitly. Do not store a shared request context in static state; this keeps tests isolated and safe for parallel execution.
- Wrap meaningful actions and assertions in `test.step(..., { box: true })` so reports show the business flow and failures point to the step boundary. Include API preparation steps in the report, with names that identify them as API actions.
- Make the smallest reasonable change. Do not modify application code, Playwright configuration, dependencies, or unrelated tests unless the requested flow cannot work without it.
- Before finishing, report the test file, any page object added or changed, command run, and pass/fail result.

## API preparation and reporting examples

Use `page.request` for setup that is outside the feature being tested. The request context shares cookies with the browser context:

```ts
// playwright/clients/AuthClient.ts
import { type APIRequestContext, expect } from '@playwright/test'

export class AuthClient {
  static async login(request: APIRequestContext, email: string, password: string) {
    const response = await request.post('/api/auth/login', {
      data: { email, password },
    })

    await expect(response).toBeOK()
  }
}
```

Call the client from a boxed preparation step, then use the UI for the behavior under test:

```ts
await test.step('Log in through the authentication API', async () => {
  await AuthClient.login(page.request, 'jor@qacart.com', 'Test@1234')
}, { box: true })

await test.step('Create and save the shipment as a draft', async () => {
  await shipmentFormPage.goto()
  await shipmentFormPage.fillReceiver(receiver)
  await shipmentFormPage.saveDraft()
}, { box: true })
```

Keep UI login coverage in a dedicated login test. Do not duplicate that UI flow in every test that requires an authenticated session.
