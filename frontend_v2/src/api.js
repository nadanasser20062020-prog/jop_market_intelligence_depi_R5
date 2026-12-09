import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 45000,
  headers: { 'Content-Type': 'application/json' }
});

export function unwrap(response) {
  const body = response?.data ?? response;
  if (body && typeof body === 'object' && body.success === false) {
    throw new Error(body.error?.message || body.error?.code || 'The API returned an error.');
  }
  return body?.data ?? body;
}

export async function get(path, params) {
  return unwrap(await client.get(path, { params }));
}

export async function post(path, payload) {
  return unwrap(await client.post(path, payload));
}

export function errorMessage(error) {
  return error?.response?.data?.error?.message || error?.response?.data?.message || error?.message || 'Unable to contact the API.';
}

export const endpoints = {
  health: '/api/v2/health',
  overview: '/api/v2/analytics/overview',
  dashboard: '/api/v2/analytics/dashboard',
  roles: '/api/v2/analytics/roles',
  role: '/api/v2/analytics/role',
  countries: '/api/v2/analytics/role/countries',
  roleSkills: '/api/v2/analytics/role/skills',
  technology: '/api/v2/analytics/role/technology-combinations',
  salaries: '/api/v2/analytics/role/salaries',
  roleWorkMode: '/api/v2/analytics/role/work-mode',
  skills: '/api/v2/analytics/skills',
  workMode: '/api/v2/analytics/work-mode',
  markets: '/api/v2/analytics/markets/arab-vs-international',
  skillMatch: '/api/v2/ml/skill-to-job-match',
  classifierStatus: '/api/v2/ml/job-family/status',
  classifierPredict: '/api/v2/ml/job-family/predict'
};
