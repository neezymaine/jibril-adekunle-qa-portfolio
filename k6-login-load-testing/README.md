# k6 Login Load Testing with Grafana Cloud

This is the k6 performance-testing project in my QA portfolio. It is kept separate from the [Selenium](../selenium-java-risevest) and [Playwright](../playwright-admin-portal) UI automation projects.

## What it demonstrates

- A k6 constant-arrival-rate scenario for an API login flow.
- Response checks and thresholds for request failures, response time, and checks.
- Grafana Cloud k6 execution and result dashboards.
- Environment-based configuration for the target URL and test credentials.

Grafana Cloud k6 can distribute test execution across managed load generators, which is useful when a planned load test needs more capacity than a single local machine. Cloud execution does not make an unsafe or unapproved test appropriate: only test systems you own or are explicitly authorized to exercise, and coordinate the load with the service owner.

## Requirements

- The [k6 CLI](https://grafana.com/docs/k6/latest/set-up/install-k6/).
- A Grafana Cloud k6 account and a Cloud access token.
- An authorized test environment with a test account.

## Configure and run

Set these variables in your shell. Keep actual credentials and tokens out of source control:

```powershell
$env:BASE_URL = "https://your-authorized-test-host.example"
$env:LOGIN_EMAIL = "your-test-account@example.com"
$env:LOGIN_PASSWORD = "set-this-locally"
$env:K6_CLOUD_TOKEN = "set-your-grafana-cloud-k6-token-locally"
```

Run locally:

```powershell
k6 run test.js
```

Run through Grafana Cloud k6:

```powershell
k6 cloud run test.js
```

`debug.js` sends one login request per iteration and prints only its status code. Use it to verify the environment and test account before running a load test:

```powershell
k6 run debug.js
```

## Load profile

The checked-in scenario is intentionally a small starting profile: **2 login requests per second for 1 minute**, with up to 20 VUs. It is not a heavy-load profile by itself. Adjust the arrival rate, duration, and VU limits in `test.js` only to match an approved test plan and the target environment's capacity. Increase load gradually and monitor both Grafana Cloud k6 results and the service under test.

The current thresholds fail the test when the HTTP failure rate reaches 1%, the 95th-percentile response time reaches 2 seconds, or checks fall below 99%.

## Files

- `test.js` — configurable login load test with checks, thresholds, and Grafana Cloud metadata.
- `debug.js` — single-request login diagnostic.
