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

const STORE_KEY = '__trucktrack_employee_store__';

function getStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = {};
  }

  return globalThis[STORE_KEY];
}

function getTenantEmployees(tenantId) {
  const key = tenantId || 'tenant-demo';
  const store = getStore();

  if (!store[key]) {
    // Mock data section pending backend integration.
    store[key] = [];
  }

  return store[key];
}

function validateEmployeePayload(payload) {
  if (!String(payload.name || '').trim()) {
    throw new Error('Employee name is required.');
  }

  if (!String(payload.role || '').trim()) {
    throw new Error('Role is required.');
  }

  if (!String(payload.contactNumber || '').trim()) {
    throw new Error('Contact number is required.');
  }

  if (!String(payload.status || '').trim()) {
    throw new Error('Status is required.');
  }
}

export async function getEmployees(tenantId) {
  await delay();
  return clone(getTenantEmployees(tenantId));
}

export async function createEmployee(payload) {
  await delay();
  validateEmployeePayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const record = {
    id: createId('employee'),
    tenantId,
    name: String(payload.name).trim(),
    role: String(payload.role).trim(),
    contactNumber: String(payload.contactNumber).trim(),
    status: String(payload.status).trim()
  };

  getTenantEmployees(tenantId).unshift(record);
  return clone(record);
}

export async function updateEmployee(payload) {
  await delay();
  validateEmployeePayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const employees = getTenantEmployees(tenantId);
  const index = employees.findIndex((item) => item.id === payload.id);

  if (index === -1) {
    throw new Error('Employee not found.');
  }

  employees[index] = {
    ...employees[index],
    name: String(payload.name).trim(),
    role: String(payload.role).trim(),
    contactNumber: String(payload.contactNumber).trim(),
    status: String(payload.status).trim()
  };

  return clone(employees[index]);
}

export async function deleteEmployee(payload) {
  await delay();

  const tenantId = payload.tenantId || 'tenant-demo';
  const employees = getTenantEmployees(tenantId);
  const nextEmployees = employees.filter((item) => item.id !== payload.id);

  if (nextEmployees.length === employees.length) {
    throw new Error('Employee not found.');
  }

  getStore()[tenantId] = nextEmployees;
  return { success: true };
}