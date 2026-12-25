import { expect } from '@playwright/test';
export class loginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    this.emailField = page.locator('#email');
    this.passwordField = page.locator('#password');
    this.loginButton = page.locator("button[type='submit']");

    this.validEmail = process.env.TEST_USERNAME;
    this.validPassword = process.env.TEST_PASSWORD;
    this.wrongPassword = 'invalid-password-for-test';
    this.wrongEmail = 'invalid-user@example.com';
    this.lessThanEightCharactersPassword = 'qwwww';
  }

  async visitAdminPage() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async fillEmail() {
    if (!this.validEmail) {
      throw new Error('Set TEST_USERNAME before running authenticated tests.');
    }
    await this.emailField.fill(this.validEmail);
  }

  async fillPassword() {
    if (!this.validPassword) {
      throw new Error('Set TEST_PASSWORD before running authenticated tests.');
    }
    await this.passwordField.fill(this.validPassword);
  }

  async fillWrongPassword() {
    await this.passwordField.fill(this.wrongPassword);
  }

  async fillLessThanEightCharactersPassword() {
    await this.passwordField.fill(this.lessThanEightCharactersPassword);
  }

  async fillWrongEmail() {
    await this.emailField.fill(this.wrongEmail);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login() {
    await this.fillEmail();
    await this.fillPassword();
    await this.clickLogin();
  }

  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL('/');
  }
}
