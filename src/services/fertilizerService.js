import api from './api';

/**
 * Sends soil and crop data to the backend to get a fertilizer recommendation.
 * @param {object} data - The data from the form.
 * @returns {Promise<object>} The prediction result from the API.
 */
export const getFertilizerRecommendation = async (data) => {
  // Convert form data values from string to number where needed
  const numericData = {
    Temparature: Number(data.Temparature),
    Humidity: Number(data.Humidity),
    Moisture: Number(data.Moisture),
    Soil_Type: data.Soil_Type,
    Crop_Type: data.Crop_Type,
    Nitrogen: Number(data.Nitrogen),
    Potassium: Number(data.Potassium),
    Phosphorous: Number(data.Phosphorous),
  };

  try {
    const response = await api.post('/api/fertilizer/predict', numericData);
    return response.data;
  } catch (error) {
    // Re-throw a more specific error message from the backend if available
    throw new Error(error.response?.data?.detail || 'Failed to get fertilizer recommendation.');
  }
};