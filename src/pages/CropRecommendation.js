import React, { useState } from 'react';
import Footer from '../components/Footer';
// We can replace the custom Loader with a Bootstrap spinner directly in the JSX
import { getCropRecommendation } from '../services/cropService';

const CropRecommendation = () => {
  const [formData, setFormData] = useState({
    N: '',
    P: '',
    K: '',
    temperature: '',
    humidity: '',
    ph: '',
    rainfall: '',
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
      const recommendation = await getCropRecommendation(formData);
      setResult(recommendation.prediction);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
    
      <main className="flex-grow-1 container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <h1 className="card-title text-center fw-bold text-dark mb-4">
                  Crop Recommendation 🌾
                </h1>
                <p className="card-text text-center text-muted mb-5">
                  Enter the soil and weather conditions to receive a crop recommendation.
                </p>
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <InputField label="Nitrogen (N)" name="N" value={formData.N} onChange={handleChange} placeholder="e.g., 90" />
                    </div>
                    <div className="col-md-6">
                      <InputField label="Phosphorus (P)" name="P" value={formData.P} onChange={handleChange} placeholder="e.g., 42" />
                    </div>
                    <div className="col-md-6">
                      <InputField label="Potassium (K)" name="K" value={formData.K} onChange={handleChange} placeholder="e.g., 43" />
                    </div>
                    <div className="col-md-6">
                      <InputField label="Temperature (°C)" name="temperature" value={formData.temperature} onChange={handleChange} placeholder="e.g., 20.8" />
                    </div>
                    <div className="col-md-6">
                      <InputField label="Humidity (%)" name="humidity" value={formData.humidity} onChange={handleChange} placeholder="e.g., 82" />
                    </div>
                    <div className="col-md-6">
                      <InputField label="pH Value" name="ph" value={formData.ph} onChange={handleChange} placeholder="e.g., 6.5" />
                    </div>
                    <div className="col-12">
                      <InputField label="Rainfall (mm)" name="rainfall" value={formData.rainfall} onChange={handleChange} placeholder="e.g., 202.9" />
                    </div>
                  </div>
                  <div className="d-grid mt-5">
                    <button type="submit" disabled={loading} className="btn btn-success btn-lg">
                      {loading ? 'Analyzing...' : 'Get Recommendation'}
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
                        Recommended Crop: <span className="text-capitalize">{result}</span>
                      </h2>
                      <p className="mb-0">
                        This crop is best suited for the provided soil and climate conditions.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>
      
    </div>
  );
};

// Helper component for Bootstrap form inputs
const InputField = ({ label, name, value, onChange, placeholder }) => (
  <div>
    <label htmlFor={name} className="form-label fw-medium">
      {label}
    </label>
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

export default CropRecommendation;