import { type Locator, type Page } from '@playwright/test'

export type ReceiverDetails = {
  fullName: string
  phone: string
  country: string
  city: string
  postalCode: string
}

export type PackageDetails = {
  weight: string
  length: string
  width: string
  height: string
}

export class ShipmentFormPage {
  get heading(): Locator {
    return this.page.getByTestId('shipment-composer-heading')
  }

  get receiverCard(): Locator {
    return this.page.getByRole('group', { name: 'Receiver Information' })
  }

  get packageCard(): Locator {
    return this.page.getByRole('group', { name: 'Package Information' })
  }

  get serviceCard(): Locator {
    return this.page.getByRole('group', { name: 'Service Information' })
  }

  get saveDraftButton(): Locator {
    return this.page.getByRole('button', { name: 'Save as Draft' })
  }

  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/')
  }

  async fillReceiver(details: ReceiverDetails) {
    await this.receiverCard.getByLabel('Full Name').fill(details.fullName)
    await this.receiverCard.getByLabel('Phone Number').fill(details.phone)
    await this.receiverCard.getByLabel('Country').selectOption({ label: details.country })
    await this.receiverCard.getByLabel('City').fill(details.city)
    await this.receiverCard.getByLabel('Postal Code').fill(details.postalCode)
  }

  async fillPackage(details: PackageDetails) {
    await this.packageCard.getByLabel('Weight (kg)').fill(details.weight)
    await this.packageCard.getByLabel('Length (cm)').fill(details.length)
    await this.packageCard.getByLabel('Width (cm)').fill(details.width)
    await this.packageCard.getByLabel('Height (cm)').fill(details.height)
  }

  async selectService(serviceId: string) {
    await this.page.locator(`input[name="serviceType"][value="${serviceId}"]`).check()
  }

  async saveDraft() {
    await this.saveDraftButton.click()
  }
}
