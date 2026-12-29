export const token = {
  get: () => localStorage.getItem('token'),
  set: (value) => localStorage.setItem('token', value),
  clear: () => localStorage.removeItem('token'),
};

export async function api(url, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (token.get()) headers.Authorization = 'Bearer ' + token.get();
  const res = await fetch('/api' + url, {
    method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'So‘rov bajarilmadi'), { status: res.status });
  return data;
}
