import { getItem, setItem, removeItem } from '@/utils/storage';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.29.178:4000/api';

// Helper function to get auth token
const getAuthToken = async () => {
  try {
    return await getItem('authToken') || '';
  } catch (error) {
    console.error('Error getting auth token:', error);
    return '';
  }
};

// Helper function to make API calls
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = await getAuthToken();

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log(`Making API call to: ${API_BASE_URL}${endpoint}`);

    // Add an abortable timeout to avoid hanging requests on mobile
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...config,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Safely parse JSON only when present
    const contentType = response.headers?.get?.('content-type') || '';
    const canParseJson = contentType.includes('application/json');
    const data = canParseJson ? await response.json() : {};

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    // Downgrade to warning to avoid red-screen spam on mobile when backend is offline
    console.warn('API Error:', error);
    throw error;
  }
};

// Auth API calls
export const authAPI = {
  register: async (userData: any) => {
    const response = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    // Save token if registration is successful
    if (response.data?.token) {
      await setItem('authToken', response.data.token);
    }

    return response;
  },

  login: async (credentials: { email: string; password: string }) => {
    const response = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    // Save token if login is successful
    if (response.data?.token) {
      await setItem('authToken', response.data.token);
    }

    return response;
  },

  logout: async () => {
    try {
      // Remove the token instead of setting it to empty string
      await removeItem('authToken');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },

  getProfile: async () => {
    return apiCall('/auth/me');
  },

  updateProfile: async (profileData: any) => {
    return apiCall('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  changePassword: async (passwordData: { currentPassword: string; newPassword: string }) => {
    return apiCall('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(passwordData),
    });
  },
};

// User Profile API calls
export const userAPI = {
  getProfile: async () => {
    return apiCall('/users/profile');
  },

  updateProfile: async (profileData: {
    fullName?: string;
    phone?: string;
    address?: any;
    dateOfBirth?: string;
    gender?: string;
    profileImage?: string;
  }) => {
    return apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  updateEmergencyContact: async (emergencyData: {
    name: string;
    phone: string;
    relationship: string;
  }) => {
    return apiCall('/users/emergency-contact', {
      method: 'PUT',
      body: JSON.stringify(emergencyData),
    });
  },

  updateMedicalInfo: async (medicalData: {
    bloodGroup?: string;
    allergies?: string[];
    chronicConditions?: string[];
    medications?: Array<{
      name: string;
      dosage: string;
      frequency: string;
    }>;
    height?: number;
    weight?: number;
  }) => {
    return apiCall('/users/medical-info', {
      method: 'PUT',
      body: JSON.stringify(medicalData),
    });
  },

  updateProfileImage: async (profileImage: string) => {
    return apiCall('/users/profile-image', {
      method: 'PUT',
      body: JSON.stringify({ profileImage }),
    });
  },

  getStats: async () => {
    return apiCall('/users/stats');
  },
};

// Pharmacy API calls
export const pharmacyAPI = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    rating?: number;
    isOpen?: boolean;
    services?: string;
    city?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }

    return apiCall(`/pharmacies?${queryParams.toString()}`);
  },

  getById: async (id: string) => {
    return apiCall(`/pharmacies/${id}`);
  },

  getNearby: async (latitude: number, longitude: number, maxDistance?: number) => {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
    });
    if (maxDistance) {
      params.append('maxDistance', maxDistance.toString());
    }

    return apiCall(`/pharmacies/nearby?${params.toString()}`);
  },
};

// Product API calls
export const productAPI = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    isFeatured?: boolean;
  }) => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }

    return apiCall(`/products?${queryParams.toString()}`);
  },

  getById: async (id: string) => {
    return apiCall(`/products/${id}`);
  },

  getFeatured: async (limit?: number) => {
    const params = limit ? `?limit=${limit}` : '';
    return apiCall(`/products/featured${params}`);
  },

  getCategories: async () => {
    return apiCall('/products/categories');
  },

  getBrands: async () => {
    return apiCall('/products/brands');
  },
};

// Doctor API calls
export const doctorAPI = {
  getAll: async () => {
    return apiCall('/doctors');
  },
};

// Health check
export const healthAPI = {
  check: async () => {
    return apiCall('/health');
  },
};

export default {
  auth: authAPI,
  user: userAPI,
  pharmacy: pharmacyAPI,
  product: productAPI,
  doctor: doctorAPI,
  health: healthAPI,
};
