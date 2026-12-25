# Playwright Admin Portal Tests

End-to-end UI tests for authentication and team-member management, implemented with Playwright Test and a page-object pattern.

## Coverage

### Login

- Successful login
- Invalid password and email
- Password length validation
- Required email and password validation

### Team-member invitations

- Invite a new team member with the Tenant Administrator role
- Require first name, email, and role
- Reject malformed email addresses
- Reject a duplicate pending invitation

## Requirements

- Node.js 20 or newer
- npm
- Google Chrome
- Access to an authorized test environment and test account

## Setup

Install project dependencies and the Playwright-managed Chrome browser:

```powershell
npm ci
npx playwright install chrome
```

Set the application URL and test-account credentials in the current PowerShell session. Use an authorized non-production test environment; these values are deliberately not committed:

```powershell
$env:PLAYWRIGHT_BASE_URL = "https://your-authorized-test-host"
$env:TEST_USERNAME = "your-test-account"
$env:TEST_PASSWORD = "your-test-password"
```

## Run tests

```powershell
npm run test:login
npm run test:invite
```

The Playwright configuration runs tests sequentially and retries failed tests twice.

> **Test data side effects:** Invitation tests create invitation records in the configured environment. Run them only against an environment where you are authorized to create test invitations.
