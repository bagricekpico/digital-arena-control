import { apiRequest } from './client';

export interface AuthResponse {
  token: string;
  user: { id: number; email: string };
}

export const login = (email: string, password: string) =>
  apiRequest<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });

export const logout = () =>
  apiRequest<void>('/api/auth/logout', {
    method: 'POST'
  });

export const me = () =>
  apiRequest<{ user: { sub: number; email: string } }>('/api/auth/me', {
    method: 'GET'
  });
