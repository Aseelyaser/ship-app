import { expect, test } from '@playwright/test'
import { AuthClient } from '../clients/AuthClient'
import { ShipmentFormPage } from '../pages/ShipmentFormPage'

test('a Jordan user can save a Jordan domestic shipment as a draft', async ({ page }) => {
  const shipmentFormPage = new ShipmentFormPage(page)
  const receiver = {
    fullName: `Playwright Jordan Receiver ${Date.now()}`,
    phone: '0799876543',
    country: 'Jordan',
    city: 'Amman',
    postalCode: '11118',
  }

  await test.step('Log in through the authentication API', async () => {
    await AuthClient.login(page.request, 'jor@qacart.com', 'Test@1234')
  }, { box: true })

  await test.step('Open the shipment creation page', async () => {
    await shipmentFormPage.goto()
    await expect(page).toHaveURL('http://localhost:3000/')
    await expect(shipmentFormPage.heading).toHaveText('Create a New Shipment')
  }, { box: true })

  await test.step('Enter the Jordan receiver details', async () => {
    await shipmentFormPage.fillReceiver(receiver)
  }, { box: true })

  await test.step('Enter package details and select domestic service', async () => {
    await shipmentFormPage.fillPackage({
      weight: '2',
      length: '20',
      width: '15',
      height: '10',
    })
    await shipmentFormPage.selectService('domestic_standard')
  }, { box: true })

  await test.step('Save the shipment as a draft', async () => {
    await shipmentFormPage.saveDraft()
    await expect(page).toHaveURL(/\/shipments\?success=true$/)
    await expect(page.getByRole('status')).toHaveText('Shipment saved successfully!')
  }, { box: true })

  const draftRow = page.getByRole('row').filter({ hasText: receiver.fullName })
  await test.step('Verify the saved shipment appears as a domestic draft', async () => {
    await expect(draftRow).toContainText('Jordan')
    await expect(draftRow).toContainText('Domestic')
    await expect(draftRow).toContainText('Draft')
  }, { box: true })

  await test.step('Open the saved draft shipment', async () => {
    await draftRow.getByRole('button', { name: /Actions for draft shipment/ }).click()
    await page.getByRole('menuitem', { name: 'View' }).click()
  }, { box: true })

  await test.step('Verify the draft shipment details', async () => {
    await expect(page).toHaveURL(/\/shipments\/\d+$/)
    await expect(page.getByRole('heading', { name: /Draft Shipment #\d+/ })).toBeVisible()
    await expect(page.getByRole('region', { name: 'Sender Information' })).toContainText('Jordan')
    await expect(page.getByRole('region', { name: 'Receiver Information' })).toContainText('Jordan')
    await expect(page.getByRole('region', { name: 'Package Details' })).toContainText('Domestic')
    await expect(page.getByRole('region', { name: 'Service & Options' })).toContainText('domestic_standard')
  }, { box: true })
})
