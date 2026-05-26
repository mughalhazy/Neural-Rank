const BASE = import.meta.env.VITE_API_BASE || '/v1';
const TIMEOUT_MS = 30000;

function friendlyNetworkError(err) {
  const msg = err?.message || '';
  if (msg === 'Failed to fetch' || msg.includes('NetworkError') || msg.includes('fetch')) {
    return new Error('Cannot reach backend — is the server running on port 10000? Run: node backend/src/server.js');
  }
  if (msg.includes('timeout') || msg.includes('aborted')) {
    return new Error('Request timed out (30 s). Backend may be overloaded or the target site is slow to respond.');
  }
  return err;
}

async function apiFetch(path, options = {}) {
  const url = `${BASE}${path}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let res;
  try {
    res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      signal: controller.signal,
      ...options,
    });
  } catch (err) {
    throw friendlyNetworkError(err);
  } finally {
    clearTimeout(timer);
  }

  let json;
  try {
    json = await res.json();
  } catch {
    throw new Error(`Backend returned non-JSON response (HTTP ${res.status})`);
  }

  if (!json.ok) {
    const msg = json.error?.message || json.error?.code || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json.data;
}

export const api = {
  health: () => apiFetch('/health'),
  modules: () => apiFetch('/modules'),

  runDefault: (context = {}) =>
    apiFetch('/run/default', {
      method: 'POST',
      body: JSON.stringify({ moduleInputs: {}, context }),
    }),

  runActivationAware: (context = {}, activationOverrides = {}) =>
    apiFetch('/run/activation-aware', {
      method: 'POST',
      body: JSON.stringify({ moduleInputs: {}, context, activationOverrides }),
    }),

  runModule: (moduleKey, moduleInput = {}, context = {}) =>
    apiFetch(`/modules/${encodeURIComponent(moduleKey)}/run`, {
      method: 'POST',
      body: JSON.stringify({ moduleInput, context }),
    }),

  recommendations: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiFetch(`/execution/recommendations${params ? `?${params}` : ''}`);
  },

  tasks: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return apiFetch(`/execution/tasks${params ? `?${params}` : ''}`);
  },

  metrics: () => apiFetch('/measurement/metrics'),
};
