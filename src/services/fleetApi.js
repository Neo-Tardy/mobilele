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

const STORE_KEY = '__trucktrack_vehicle_store__';

function getStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = {};
  }

  return globalThis[STORE_KEY];
}

function getTenantVehicles(tenantId) {
  const key = tenantId || 'tenant-demo';
  const store = getStore();

  if (!store[key]) {
    // Mock data section pending backend integration.
    store[key] = [];
  }

  return store[key];
}

function validateVehiclePayload(payload) {
  if (!String(payload.plateNumber || '').trim()) {
    throw new Error('Plate number is required.');
  }

  if (!String(payload.model || '').trim()) {
    throw new Error('Model is required.');
  }

  if (!String(payload.capacity || '').trim()) {
    throw new Error('Capacity is required.');
  }

  if (!String(payload.status || '').trim()) {
    throw new Error('Status is required.');
  }
}

export async function getVehicles(tenantId) {
  await delay();
  return clone(getTenantVehicles(tenantId));
}

export async function createVehicle(payload) {
  await delay();
  validateVehiclePayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const record = {
    id: createId('vehicle'),
    tenantId,
    plateNumber: String(payload.plateNumber).trim(),
    model: String(payload.model).trim(),
    capacity: String(payload.capacity).trim(),
    status: String(payload.status).trim()
  };

  getTenantVehicles(tenantId).unshift(record);
  return clone(record);
}

export async function updateVehicle(payload) {
  await delay();
  validateVehiclePayload(payload);

  const tenantId = payload.tenantId || 'tenant-demo';
  const vehicles = getTenantVehicles(tenantId);
  const index = vehicles.findIndex((item) => item.id === payload.id);

  if (index === -1) {
    throw new Error('Vehicle not found.');
  }

  vehicles[index] = {
    ...vehicles[index],
    plateNumber: String(payload.plateNumber).trim(),
    model: String(payload.model).trim(),
    capacity: String(payload.capacity).trim(),
    status: String(payload.status).trim()
  };

  return clone(vehicles[index]);
}

export async function deleteVehicle(payload) {
  await delay();

  const tenantId = payload.tenantId || 'tenant-demo';
  const vehicles = getTenantVehicles(tenantId);
  const nextVehicles = vehicles.filter((item) => item.id !== payload.id);

  if (nextVehicles.length === vehicles.length) {
    throw new Error('Vehicle not found.');
  }

  getStore()[tenantId] = nextVehicles;
  return { success: true };
}