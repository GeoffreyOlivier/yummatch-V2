import { env } from '../config/env';
import { supabaseClient } from './supabase-client';
import type { ApiResponse } from '../types/api';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export const httpClient = {
  async request<T>(path: string, method: HttpMethod, body?: unknown): Promise<ApiResponse<T>> {
    const {
      data: { session },
    } = await supabaseClient.auth.getSession();

    const response = await fetch(`${env.VITE_API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    return (await response.json()) as ApiResponse<T>;
  },
};
