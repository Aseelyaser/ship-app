import { type Locator, type Page } from '@playwright/test'

export class ShipmentsPage {
  constructor(readonly page: Page) {}

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'My Shipments' })
  }

  shipmentRow(receiverName: string): Locator {
    return this.page.getByRole('row').filter({ hasText: receiverName })
  }

  async goto() {
    await this.page.goto('/shipments')
  }

  async finalizeShipment(receiverName: string) {
    const row = this.shipmentRow(receiverName)
    await row.getByRole('button', { name: /Actions for draft shipment/ }).click()
    await this.page.getByRole('menuitem', { name: 'Finalize Shipment' }).click()
  }
}
