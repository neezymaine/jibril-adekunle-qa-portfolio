// @ts-check
import { randomInt, randomUUID } from 'node:crypto';
import { test } from '@playwright/test';
import { invitePage } from '../pages/invitePage.js';
import { loginPage } from '../pages/loginPage.js';

const firstNames = ['Avery', 'Jordan', 'Riley', 'Taylor', 'Morgan'];
const lastNames = ['Quinn', 'Reed', 'Parker', 'Blake', 'Hayes'];

function createInvitee() {
  const id = randomUUID().slice(0, 8);
  return {
    firstName: firstNames[randomInt(firstNames.length)],
    lastName: lastNames[randomInt(lastNames.length)],
    email: `qa.tenant.${id}@example.com`,
  };
}

/** @param {import('@playwright/test').Page} page */
async function openUsersPage(page) {
  const login = new loginPage(page);
  await login.visitAdminPage();
  await login.login();

  const userInvite = new invitePage(page);
  await userInvite.openUsersFromMenuSearch();
  return userInvite;
}

/** @param {import('@playwright/test').Page} page */
async function openInviteForm(page) {
  const userInvite = await openUsersPage(page);
  await userInvite.openInviteForm();
  return userInvite;
}

test('invite a generated user as tenant administrator', async ({ page }) => {
  const userInvite = await openUsersPage(page);
  await userInvite.inviteTenantAdministrator(createInvitee());
});

test('requires a first name before sending an invitation', async ({ page }) => {
  const userInvite = await openInviteForm(page);
  const invitee = createInvitee();

  await userInvite.fillInviteForm({
    lastName: invitee.lastName,
    email: invitee.email,
  });
  await userInvite.selectTenantAdministratorRole();
  await userInvite.expectInviteFormDisabled();
});

test('requires an email before sending an invitation', async ({ page }) => {
  const userInvite = await openInviteForm(page);
  const invitee = createInvitee();

  await userInvite.fillInviteForm({
    firstName: invitee.firstName,
    lastName: invitee.lastName,
  });
  await userInvite.selectTenantAdministratorRole();
  await userInvite.expectInviteFormDisabled();
});

test('requires a role before sending an invitation', async ({ page }) => {
  const userInvite = await openInviteForm(page);
  const invitee = createInvitee();

  await userInvite.fillInviteForm(invitee);
  await userInvite.expectInviteFormDisabled();
});

test('rejects an invalid email address', async ({ page }) => {
  const userInvite = await openInviteForm(page);
  const invitee = createInvitee();

  await userInvite.fillInviteForm({
    firstName: invitee.firstName,
    lastName: invitee.lastName,
    email: 'not-an-email',
  });
  await userInvite.selectTenantAdministratorRole();
  await userInvite.expectInviteFormDisabled();
});

test('rejects an email with an existing pending invitation', async ({ page }) => {
  const userInvite = await openUsersPage(page);
  const invitee = createInvitee();

  await userInvite.inviteTenantAdministrator(invitee);
  await userInvite.openUsersList();
  await userInvite.openInviteForm();
  await userInvite.fillInviteForm(invitee);
  await userInvite.selectTenantAdministratorRole();
  await userInvite.submitInvitation();

  await userInvite.expectDuplicateInvitationError(invitee.email);


});