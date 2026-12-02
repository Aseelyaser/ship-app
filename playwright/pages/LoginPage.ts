import { type Locator, type Page } from '@playwright/test'

export class LoginPage {
  get emailInput(): Locator { return this.page.getByLabel('Email') }
  get passwordInput(): Locator { return this.page.getByLabel('Password') }
  get submitButton(): Locator { return this.page.getByRole('button', { name: 'Log In' }) }

  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/login')
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }
}
