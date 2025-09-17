export async function fetchProfile() {
  const token = localStorage.getItem('navyug_token');
  if (!token) return null;
  const res = await fetch('/api/profile', { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const data = await res.json();
  return data.user;
}
