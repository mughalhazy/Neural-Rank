const BASE = import.meta.env.VITE_API_BASE || '/v1';

async function apiFetch(path, options = {}) {
  const url = `${BASE}${path}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error?.message || `HTTP ${res.status}`);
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
