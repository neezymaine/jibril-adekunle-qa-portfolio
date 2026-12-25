// @ts-check
import { expect } from '@playwright/test';

/**
 * @typedef {object} InviteFormValues
 * @property {string} [firstName]
 * @property {string} [lastName]
 * @property {string} [email]
 */

export class invitePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.menuSearchButton = page.locator('[data-testid="button-open-search-sidebar"]');
    this.menuSearchInput = page.getByPlaceholder(/Search pages, alerts, customers, transactions/);
    this.usersSearchResult = page.getByTestId('search-route-aml-users');
    this.inviteButton = page.getByRole('button', { name: /Invite team member/ });
    this.firstNameField = page.locator('#invite-first');
    this.lastNameField = page.locator('#invite-last');
    this.emailField = page.locator('#invite-email');
    this.tenantAdministratorRole = page.getByRole('checkbox', {
      name: 'Tenant Administrator',
      exact: true,
    });
    this.sendInvitationButton = page.getByRole('button', {
      name: 'Send invitation',
      exact: true,
    });
  }

  async openUsersFromMenuSearch() {
    const tourOverlay = this.page.locator('[data-testid="tour-overlay"]');
    if (await tourOverlay.isVisible()) {
      await this.page.keyboard.press('Escape');
    }

    await this.menuSearchButton.click();
    await this.menuSearchInput.fill('user');
    await this.usersSearchResult.click();
    await expect(this.page).toHaveURL(/\/team-management$/);
  }

  async openInviteForm() {
    await this.inviteButton.click();
  }

  async openUsersList() {
    await this.page.goto('/team-management');
    await expect(this.page).toHaveURL(/\/team-management$/);
  }

  /** @param {InviteFormValues} values */
  async fillInviteForm({ firstName, lastName, email }) {
    if (firstName !== undefined) {
      await this.firstNameField.fill(firstName);
    }
    if (lastName !== undefined) {
      await this.lastNameField.fill(lastName);
    }
    if (email !== undefined) {
      await this.emailField.fill(email);
    }
  }

  async selectTenantAdministratorRole() {
    await this.tenantAdministratorRole.check();
    await expect(this.tenantAdministratorRole).toBeChecked();
  }

  async submitInvitation() {
    await this.sendInvitationButton.click();
  }

  async expectInviteFormDisabled() {
    await expect(this.sendInvitationButton).toBeDisabled();
  }

  /** @param {string} email */
  async expectDuplicateInvitationError(email) {
    await expect(
      this.page.getByText(`An invitation has already been sent to ${email}`, { exact: true }),
    ).toBeVisible();
  }

  /** @param {{ firstName: string, lastName: string, email: string }} invitee */
  async inviteTenantAdministrator({ firstName, lastName, email }) {
    await this.openInviteForm();
    await this.fillInviteForm({ firstName, lastName, email });
    await this.selectTenantAdministratorRole();
    await this.submitInvitation();
    await expect(this.page.getByText(email, { exact: true })).toBeVisible();
    await expect(this.page.getByText('Roles when they join')).toBeVisible();
    await expect(this.page.getByText('Tenant Administrator', { exact: true }).last()).toBeVisible();
  }
}
