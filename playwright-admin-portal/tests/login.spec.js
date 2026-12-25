// tests/login.spec.js
import { test, expect } from '@playwright/test';
import { loginPage } from '../pages/loginPage.js';

test('valid user can log in', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.login();
  await login.verifySuccessfulLogin();

  // Stronger check: the login form should be gone after a successful login
  await expect(login.emailField).toBeHidden();
});

test('invalid password', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.fillEmail();
  await login.fillWrongPassword();
  await login.clickLogin();
  await expect(page.getByText('Invalid email or password')).toBeVisible();
});

test('less than eight characters password', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.fillEmail();
  await login.fillLessThanEightCharactersPassword();
  await login.clickLogin();
  await expect(page.getByText('password must be longer than or equal to 8 characters')).toBeVisible();
});

test('empty password is blocked by native validation', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.fillEmail();
  await login.clickLogin();

  expect(
    await login.passwordField.evaluate((element) => {
      if (!(element instanceof HTMLInputElement)) {
        throw new Error('Expected the password field to be an input.');
      }
      return element.checkValidity();
    }),
  ).toBe(false);
});

test('empty email and password are blocked by native validation', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.clickLogin();

  expect(
    await login.emailField.evaluate((element) => {
      if (!(element instanceof HTMLInputElement)) {
        throw new Error('Expected the email field to be an input.');
      }
      return element.checkValidity();
    }),
  ).toBe(false);
});

test('invalid email', async ({ page }) => {
  const login = new loginPage(page);

  await login.visitAdminPage();
  await login.fillWrongEmail();
  await login.fillPassword();
  await login.clickLogin();
  await expect(page.getByText('Invalid email or password')).toBeVisible();
});