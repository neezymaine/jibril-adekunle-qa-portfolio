import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL;
if (!BASE_URL) {
  throw new Error('BASE_URL is required, for example https://your-test-host.example');
}

export default function () {
  const res = http.post(
    `${BASE_URL.replace(/\/+$/, '')}/api/auth/login`,
    JSON.stringify({ email: __ENV.LOGIN_EMAIL, password: __ENV.LOGIN_PASSWORD }),
    { headers: { 'Content-Type': 'application/json' } }
  );
  console.log('status: ' + res.status);
}