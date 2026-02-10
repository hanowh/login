const API_URL = window.location.origin;

interface AuthResponse {
  token?: string;
  email?: string;
  message?: string;
}

async function request(url: string, options: RequestInit = {}): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data: AuthResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error en la solicitud');
  }

  return data;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function register(email: string, password: string): Promise<AuthResponse> {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function verify(token: string): Promise<AuthResponse> {
  return request('/api/auth/verify', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function logout(token: string): Promise<AuthResponse> {
  return request('/api/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}
