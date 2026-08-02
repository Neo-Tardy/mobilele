const BASE_URL = 'https://api.trucktrack.example.com';
// Placeholder backend URL. Replace this value with the real API endpoint when Sprint 2 wiring is available.

const MOCK_AUTH_REGISTRY_KEY = '__trucktrack_mock_auth_registry__';

function delay(milliseconds = 350) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function createId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getRegistry() {
  if (!globalThis[MOCK_AUTH_REGISTRY_KEY]) {
    globalThis[MOCK_AUTH_REGISTRY_KEY] = [];
  }

  return globalThis[MOCK_AUTH_REGISTRY_KEY];
}

function buildDisplayName(email) {
  const localPart = String(email || '')
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .trim();

  if (!localPart) {
    return 'TruckTrack User';
  }

  return localPart
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function normalizeSession(session) {
  return {
    token: session.token,
    tenantId: session.tenantId,
    user: session.user
  };
}

async function fetchJson(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message = payload?.message || payload?.error || 'Something went wrong while contacting the server.';
    throw new Error(message);
  }

  return payload;
}

async function mockAuthRequest(path, options = {}) {
  await delay();

  const body = options.body ? JSON.parse(options.body) : {};

  if (path === '/auth/login') {
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '').trim();

    if (!email || !password) {
      throw new Error('Email and password are required.');
    }

    const registry = getRegistry();
    const matchedAccount = registry.find((account) => account.email === email && account.password === password);

    if (matchedAccount) {
      return normalizeSession(clone({
        token: matchedAccount.token,
        tenantId: matchedAccount.tenantId,
        user: matchedAccount.user
      }));
    }

    return normalizeSession({
      token: createId('token'),
      tenantId: 'tenant-demo',
      user: {
        name: buildDisplayName(email),
        email,
        companyName: 'TruckTrack Logistics'
      }
    });
  }

  if (path === '/auth/register') {
    const companyName = String(body.companyName || body.company || '').trim();
    const adminName = String(body.adminName || body.fullName || body.contactName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '').trim();
    const confirmPassword = String(body.confirmPassword || '').trim();

    if (!companyName) {
      throw new Error('Company name is required.');
    }

    if (!adminName) {
      throw new Error('Admin name is required.');
    }

    if (!email) {
      throw new Error('Admin email is required.');
    }

    if (!password) {
      throw new Error('Password is required.');
    }

    if (confirmPassword && confirmPassword !== password) {
      throw new Error('Passwords do not match.');
    }

    const tenantId = createId('tenant');
    const token = createId('token');
    const user = {
      name: adminName,
      email,
      companyName
    };

    getRegistry().unshift({
      email,
      password,
      tenantId,
      token,
      user
    });

    return normalizeSession({ token, tenantId, user });
  }

  throw new Error('Unsupported mock auth endpoint.');
}

async function request(path, options = {}) {
  const isPlaceholderBaseUrl = BASE_URL.includes('example.com');

  if (isPlaceholderBaseUrl) {
    return mockAuthRequest(path, options);
  }

  try {
    return await fetchJson(path, options);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'A network error occurred.';
    throw new Error(message);
  }
}

export async function loginApi(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function registerApi(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}