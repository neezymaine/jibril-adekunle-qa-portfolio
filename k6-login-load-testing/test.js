import http from 'k6/http';
import { check } from 'k6';

export const options = {
  scenarios: {
    login_load: {
      executor: 'constant-arrival-rate',
      rate: 2,                // 2 logins per second
      timeUnit: '1s',
      duration: '1m',
      preAllocatedVUs: 10,
      maxVUs: 20,
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<2000'],
    checks: ['rate>0.99'],
  },
  cloud: {
    name: 'Login API load test',
  },
};

const BASE_URL = __ENV.BASE_URL;
if (!BASE_URL) {
  throw new Error('BASE_URL is required, for example https://your-test-host.example');
}

const URL = `${BASE_URL.replace(/\/+$/, '')}/api/auth/login`;

export default function () {
  const payload = JSON.stringify({
    email: __ENV.LOGIN_EMAIL,
    password: __ENV.LOGIN_PASSWORD,
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
    tags: { name: 'POST /api/auth/login' },
  };

  const res = http.post(URL, payload, params);

  if (res.status !== 200 && res.status !== 201) {
    console.log(`Login request failed with status=${res.status}`);
  }

  check(res, {
    'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
    'response time < 2s': (r) => r.timings.duration < 2000,
    'no server error': (r) => r.status > 0 && r.status < 500,
  });
}