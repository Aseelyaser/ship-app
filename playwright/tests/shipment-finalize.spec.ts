import { expect, test } from '@playwright/test'
import { AuthClient } from '../clients/AuthClient'
import { ShipmentClient } from '../clients/ShipmentClient'
import { ShipmentsPage } from '../pages/ShipmentsPage'

test('a user can finalize a draft shipment from the shipment table', async ({ page }) => {
  const shipmentsPage = new ShipmentsPage(page)
  const receiverName = `Playwright Finalize Receiver ${Date.now()}`

  await test.step('Log in through the authentication API', async () => {
    await AuthClient.login(page.request, 'jor@qacart.com', 'Test@1234')
  }, { box: true })

  await test.step('Create a draft shipment through the API', async () => {
    await ShipmentClient.createDraft(page.request, { receiverName })
  }, { box: true })

  await test.step('Open the shipment table', async () => {
    await shipmentsPage.goto()
    await expect(shipmentsPage.heading).toBeVisible()
    await expect(shipmentsPage.shipmentRow(receiverName)).toContainText('Draft')
  }, { box: true })

  await test.step('Finalize the draft from the shipment row actions', async () => {
    await shipmentsPage.finalizeShipment(receiverName)
  }, { box: true })

  await test.step('Verify the shipment is finalized with a tracking number', async () => {
    const row = shipmentsPage.shipmentRow(receiverName)
    await expect(row).toContainText('Finalized')
    await expect(row.getByRole('rowheader')).toHaveText(/TR\d{9}/)
  }, { box: true })
})
