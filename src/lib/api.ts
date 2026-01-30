const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const adminApi = {
  // Login admin and get token
  login: async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Login failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Get complaints for admin's department
  getDepartmentComplaints: async (token: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports/dashboard`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.data || data;
    } catch (error) {
      console.error('Error fetching complaints:', error);
      throw error;
    }
  },

  // Submit admin response to complaint
  submitResponse: async (
    complaintId: string,
    response: { duration: string; actions: string; description: string },
    token: string
  ) => {
    try {
      const endpoint = `${API_BASE_URL}/reports/${complaintId}/status`;
      
      const response_obj = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          adminActions: response.actions,
          adminDuration: response.duration,
          adminDescription: response.description,
          status: 'In Progress',
        }),
      });

      if (!response_obj.ok) {
        throw new Error(`API Error: ${response_obj.statusText}`);
      }

      return await response_obj.json();
    } catch (error) {
      console.error('Error submitting response:', error);
      throw error;
    }
  },

  // Update complaint status
  updateStatus: async (
    complaintId: string,
    status: string,
    token: string
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports/${complaintId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating status:', error);
      throw error;
    }
  },

  // Update complaint priority
  updatePriority: async (
    complaintId: string,
    priority: string,
    token: string
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports/${complaintId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priority }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating priority:', error);
      throw error;
    }
  },

  // Set resolution timeline
  updateTimeline: async (
    complaintId: string,
    deadline: Date,
    token: string
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports/${complaintId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resolutionDeadline: deadline }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating timeline:', error);
      throw error;
    }
  },
};
