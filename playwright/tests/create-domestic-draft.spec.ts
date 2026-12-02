import { expect, test } from '@playwright/test'
import { ShipmentFormPage } from '../pages/ShipmentFormPage'
import { LoginPage } from '../pages/LoginPage'

test('a Jordan user can save a Jordan domestic shipment as a draft', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const shipmentFormPage = new ShipmentFormPage(page)
  const receiver = {
    fullName: `Playwright Jordan Receiver ${Date.now()}`,
    phone: '0799876543',
    country: 'Jordan',
    city: 'Amman',
    postalCode: '11118',
  }

  await loginPage.goto()
  await loginPage.login('jor@qacart.com', 'Test@1234')
  await expect(page).toHaveURL('http://localhost:3000/')

  await expect(shipmentFormPage.heading).toHaveText('Create a New Shipment')
  await shipmentFormPage.fillReceiver(receiver)
  await shipmentFormPage.fillPackage({
    weight: '2',
    length: '20',
    width: '15',
    height: '10',
  })
  await shipmentFormPage.selectService('domestic_standard')
  await shipmentFormPage.saveDraft()

  await expect(page).toHaveURL(/\/shipments\?success=true$/)
  await expect(page.getByRole('status')).toHaveText('Shipment saved successfully!')

  const draftRow = page.getByRole('row').filter({ hasText: receiver.fullName })
  await expect(draftRow).toContainText('Jordan')
  await expect(draftRow).toContainText('Domestic')
  await expect(draftRow).toContainText('Draft')

  await draftRow.getByRole('button', { name: /Actions for draft shipment/ }).click()
  await page.getByRole('menuitem', { name: 'View' }).click()

  await expect(page).toHaveURL(/\/shipments\/\d+$/)
  await expect(page.getByRole('heading', { name: /Draft Shipment #\d+/ })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Sender Information' })).toContainText('Jordan')
  await expect(page.getByRole('region', { name: 'Receiver Information' })).toContainText('Jordan')
  await expect(page.getByRole('region', { name: 'Package Details' })).toContainText('Domestic')
  await expect(page.getByRole('region', { name: 'Service & Options' })).toContainText('domestic_standard')
})
