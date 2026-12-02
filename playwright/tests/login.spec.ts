import { expect, test } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'

test('a seeded user can log in successfully', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const homePage = new HomePage(page)

  await loginPage.goto()
  await expect(loginPage.emailInput).toBeVisible()

  await loginPage.login('jor@qacart.com', 'Test@1234')

  await expect(page).toHaveURL('http://localhost:3000/')
  await expect(homePage.heading).toBeVisible()
  await expect(homePage.heading).toHaveText('Create a New Shipment')
})
