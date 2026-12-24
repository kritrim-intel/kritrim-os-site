// JSON helper for the backend endpoints used by the Contact form.
// The static GitHub Pages build has no backend, so this call fails there.
export async function request<T = Record<string, any>>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  let data: any = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }
  if (!response.ok) {
    const detail = Array.isArray(data.detail)
      ? data.detail.map((item: { msg: string }) => item.msg).join(' ')
      : data.detail;
    throw new Error(detail || `Request failed (${response.status}).`);
  }
  return data as T;
}
