import api from './api'; // Correct: Import the default export

/**
 * Sends crop data to the backend to get a recommendation.
 * @param {object} cropData - The data from the form.
 * @returns {Promise<object>} The prediction result from the API.
 */
export const getCropRecommendation = async (cropData) => {
  // Convert form data values from string to number
  const numericData = {
    N: Number(cropData.N),
    P: Number(cropData.P),
    K: Number(cropData.K),
    temperature: Number(cropData.temperature),
    humidity: Number(cropData.humidity),
    ph: Number(cropData.ph),
    rainfall: Number(cropData.rainfall),
  };

  try {
    // Correct: Use the pre-configured api instance
    const response = await api.post('/api/crop/predict', numericData);
    return response.data;
  } catch (error) {
    // Re-throw a more specific error message from the backend if available
    throw new Error(error.response?.data?.detail || 'Failed to get recommendation.');
  }
};