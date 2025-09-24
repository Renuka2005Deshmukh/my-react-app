import React, { useState } from 'react';
import { getFertilizerRecommendation } from '../services/fertilizerService';

const FertilizerRecommendation = () => {
  const [formData, setFormData] = useState({
    Temparature: '',
    Humidity: '',
    Moisture: '',
    Soil_Type: '',
    Crop_Type: '',
    Nitrogen: '',
    Potassium: '',
    Phosphorous: '',
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Sample options for dropdowns - you can expand these
  const soilTypes = ['Sandy', 'Loamy', 'Black', 'Red', 'Clayey'];
  const cropTypes = ['Maize', 'Sugarcane', 'Cotton', 'Tobacco', 'Paddy', 'Barley', 'Wheat', 'Millets', 'Oil seeds', 'Pulses', 'Ground Nuts'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const recommendation = await getFertilizerRecommendation(formData);
      setResult(recommendation.prediction); // Assuming API returns { "prediction": "FertilizerName" }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0">
            <div className="card-body p-5">
              <h1 className="card-title text-center fw-bold text-dark mb-4">
                Fertilizer Recommendation 🌱
              </h1>
              <p className="card-text text-center text-muted mb-5">
                Enter the details below to find the best fertilizer for your crops.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  {/* Input Fields */}
                  <div className="col-md-6">
                    <InputField label="Temperature (°C)" name="Temparature" value={formData.Temparature} onChange={handleChange} placeholder="e.g., 26" />
                  </div>
                  <div className="col-md-6">
                    <InputField label="Humidity (%)" name="Humidity" value={formData.Humidity} onChange={handleChange} placeholder="e.g., 52" />
                  </div>
                  <div className="col-md-6">
                    <InputField label="Moisture (%)" name="Moisture" value={formData.Moisture} onChange={handleChange} placeholder="e.g., 38" />
                  </div>
                  <div className="col-md-6">
                    <InputField label="Nitrogen (N)" name="Nitrogen" value={formData.Nitrogen} onChange={handleChange} placeholder="e.g., 37" />
                  </div>
                  <div className="col-md-6">
                    <InputField label="Potassium (K)" name="Potassium" value={formData.Potassium} onChange={handleChange} placeholder="e.g., 0" />
                  </div>
                  <div className="col-md-6">
                    <InputField label="Phosphorous (P)" name="Phosphorous" value={formData.Phosphorous} onChange={handleChange} placeholder="e.g., 0" />
                  </div>

                  {/* Dropdown Selects */}
                  <div className="col-md-6">
                    <SelectField label="Soil Type" name="Soil_Type" value={formData.Soil_Type} onChange={handleChange} options={soilTypes} />
                  </div>
                  <div className="col-md-6">
                    <SelectField label="Crop Type" name="Crop_Type" value={formData.Crop_Type} onChange={handleChange} options={cropTypes} />
                  </div>
                </div>

                <div className="d-grid mt-5">
                  <button type="submit" disabled={loading} className="btn btn-success btn-lg">
                    {loading ? 'Getting Recommendation...' : 'Suggest Fertilizer'}
                  </button>
                </div>
              </form>

              {/* Results Section */}
              <div className="mt-5 text-center">
                {loading && (
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                )}
                {error && <div className="alert alert-danger">{error}</div>}
                {result && (
                  <div className="alert alert-success border-success">
                    <h2 className="alert-heading h4 fw-bold">
                      Recommended Fertilizer: <span className="text-capitalize">{result}</span>
                    </h2>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for text inputs
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div>
    <label htmlFor={name} className="form-label fw-medium">{label}</label>
    <input
      type="number"
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      step="any"
      required
      className="form-control"
    />
  </div>
);

// Helper component for dropdowns
const SelectField = ({ label, name, value, onChange, options }) => (
  <div>
    <label htmlFor={name} className="form-label fw-medium">{label}</label>
    <select id={name} name={name} value={value} onChange={onChange} className="form-select" required>
      <option value="" disabled>Select {label}</option>
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </div>
);


export default FertilizerRecommendation;