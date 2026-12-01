import { type Locator, type Page } from '@playwright/test'

export class HomePage {
  get heading(): Locator {
    return this.page.getByTestId('shipment-composer-heading')
  }

  constructor(readonly page: Page) {}
}
