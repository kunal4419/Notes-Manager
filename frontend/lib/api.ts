const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface Task {
  _id: string;
  userId: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  createdAt: string;
  updatedAt: string;
}

class ApiClient {
  private getHeaders(token?: string): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        headers['Authorization'] = `Bearer ${storedToken}`;
      }
    }
    
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }));
      throw new Error(error.message || 'An error occurred');
    }
    return response.json();
  }

  // Auth APIs
  async register(data: { name: string; email: string; password: string }): Promise<LoginResponse> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<LoginResponse>(response);
  }

  async login(data: { email: string; password: string }): Promise<LoginResponse> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<LoginResponse>(response);
  }

  // User APIs
  async getUserProfile(): Promise<{ user: User }> {
    const response = await fetch(`${API_URL}/user/profile`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ user: User }>(response);
  }

  async updateUserProfile(data: { name?: string; email?: string }): Promise<{ message: string; user: User }> {
    const response = await fetch(`${API_URL}/user/profile`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<{ message: string; user: User }>(response);
  }

  // Task APIs
  async getTasks(params?: { search?: string; status?: string }): Promise<{ tasks: Task[] }> {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    const response = await fetch(`${API_URL}/tasks${queryString}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ tasks: Task[] }>(response);
  }

  async createTask(data: { title: string; description?: string; status?: string }): Promise<{ message: string; task: Task }> {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<{ message: string; task: Task }>(response);
  }

  async updateTask(id: string, data: { title?: string; description?: string; status?: string }): Promise<{ message: string; task: Task }> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<{ message: string; task: Task }>(response);
  }

  async deleteTask(id: string): Promise<{ message: string }> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }
}

export const apiClient = new ApiClient();
