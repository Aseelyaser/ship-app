import { expect, test } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { RegisterPage } from '../pages/RegisterPage'

test('a user can register successfully', async ({ page }) => {
  const registrationData = {
    email: `playwright-${Date.now()}@example.com`,
    password: 'Test@1234',
    confirmPassword: 'Test@1234',
    fullName: 'Playwright Test User',
    phone: '0501234567',
    country: 'Jordan',
    city: 'Amman',
    postalCode: '11118',
    street: 'Test Street 123',
  }

const registerPage = new RegisterPage(page)
  const homePage = new HomePage(page)

  // Navigate to registration
  await registerPage.goto()

  // Verify registration page
  await expect(registerPage.container).toBeVisible()
  await expect(registerPage.heading).toHaveText('Create a New Account')

  // Fill and submit registration form
  await registerPage.fillForm(registrationData)
  await registerPage.submit()

  // Verify successful registration
  await expect(page).toHaveURL('http://localhost:3000/')
  await expect(homePage.heading).toBeVisible()
  await expect(homePage.heading).toHaveText('Create a New Shipment')
})
