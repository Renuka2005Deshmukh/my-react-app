import api from './api'; // Correct: Import the default export

/**
 * Logs a user in by sending their credentials to the backend.
 * @param {object} credentials - {email, password}
 * @returns {Promise<object>} The server response, likely containing a token.
 */
export const loginUser = async (credentials) => {
  try {
    // Correct: Use the pre-configured api instance
    const response = await api.post('/api/users/login', credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Failed to login.');
  }
};

/**
 * Registers a new user.
 * @param {object} userData - {username, email, password}
 * @returns {Promise<object>} The server response.
 */
export const signupUser = async (userData) => {
  try {
    // Correct: Use the pre-configured api instance
    const response = await api.post('/api/users/register', userData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Failed to create account.');
  }
};