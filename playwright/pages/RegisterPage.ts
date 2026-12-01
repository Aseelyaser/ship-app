import { type Locator, type Page } from '@playwright/test'

export type RegistrationDetails = {
  email: string
  password: string
  confirmPassword: string
  fullName: string
  phone: string
  country: string
  city: string
  postalCode: string
  street: string
}

export class RegisterPage {
  get container(): Locator { return this.page.getByTestId('register-page') }
  get heading(): Locator { return this.page.getByTestId('register-heading') }
  get emailInput(): Locator { return this.page.getByTestId('register-email') }
  get passwordInput(): Locator { return this.page.getByTestId('register-password') }
  get confirmPasswordInput(): Locator { return this.page.getByTestId('register-confirm-password') }
  get fullNameInput(): Locator { return this.page.getByTestId('register-full-name') }
  get phoneInput(): Locator { return this.page.getByTestId('register-phone') }
  get countrySelect(): Locator { return this.page.getByTestId('register-country') }
  get cityInput(): Locator { return this.page.getByTestId('register-city') }
  get postalCodeInput(): Locator { return this.page.getByTestId('register-postal-code') }
  get streetInput(): Locator { return this.page.getByTestId('register-street') }
  get submitButton(): Locator { return this.page.getByTestId('register-submit') }
  get errorMessage(): Locator { return this.page.getByRole('alert') }

  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/register')
  }

  async fillForm(details: RegistrationDetails) {
    await this.emailInput.fill(details.email)
    await this.passwordInput.fill(details.password)
    await this.confirmPasswordInput.fill(details.confirmPassword)
    await this.fullNameInput.fill(details.fullName)
    await this.phoneInput.fill(details.phone)
    await this.countrySelect.selectOption({ label: details.country })
    await this.cityInput.fill(details.city)
    await this.postalCodeInput.fill(details.postalCode)
    await this.streetInput.fill(details.street)
  }

  async submit() {
    await this.submitButton.click()
  }
}
