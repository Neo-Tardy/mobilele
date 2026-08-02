function delay(milliseconds = 250) {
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

const STORE_KEY = '__trucktrack_contacts_store__';

function getStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = {};
  }

  return globalThis[STORE_KEY];
}

function getTenantContacts(tenantId) {
  const key = tenantId || 'tenant-demo';
  const store = getStore();

  if (!store[key]) {
    // Mock data section para pending backend integration.
    store[key] = [];
  }

  return store[key];
}

function validateContactPayload(payload) {
  if (!String(payload.name || '').trim()) {
    throw new Error('Contact name is required.');
  }

  if (!String(payload.company || '').trim()) {
    throw new Error('Company is required.');
  }

  if (!String(payload.role || '').trim()) {
    throw new Error('Role is required.');
  }

  if (!String(payload.phone || '').trim()) {
    throw new Error('Phone number is required.');
  }

  if (!String(payload.email || '').trim()) {
    throw new Error('Email is required.');
  }
}

export async function getContacts(tenantId) {
  await delay();
  return clone(getTenantContacts(tenantId));
}

export async function createContact(payload) {
  await delay();
  validateContactPayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const record = {
    id: createId('contact'),
    tenantId,
    name: String(payload.name).trim(),
    company: String(payload.company).trim(),
    role: String(payload.role).trim(),
    phone: String(payload.phone).trim(),
    email: String(payload.email).trim()
  };

  getTenantContacts(tenantId).unshift(record);
  return clone(record);
}

export async function updateContact(payload) {
  await delay();
  validateContactPayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const contacts = getTenantContacts(tenantId);
  const index = contacts.findIndex((item) => item.id === payload.id);

  if (index === -1) {
    throw new Error('Contact not found.');
  }

  contacts[index] = {
    ...contacts[index],
    name: String(payload.name).trim(),
    company: String(payload.company).trim(),
    role: String(payload.role).trim(),
    phone: String(payload.phone).trim(),
    email: String(payload.email).trim()
  };

  return clone(contacts[index]);
}

export async function deleteContact(payload) {
  await delay();

  const tenantId = payload.tenantId || 'tenant-demo';
  const contacts = getTenantContacts(tenantId);
  const nextContacts = contacts.filter((item) => item.id !== payload.id);

  if (nextContacts.length === contacts.length) {
    throw new Error('Contact not found.');
  }

  getStore()[tenantId] = nextContacts;
  return { success: true };
}