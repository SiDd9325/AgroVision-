import React, { useState } from 'react';
import Loader from '../components/Loader';
import { UploadIcon, PreventionIcon } from '../components/Icons';
import type { Prediction } from '../types';
import { tomatoDiseases } from '../data/diseases';

const PredictPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Tabular inputs
  const [humidity, setHumidity] = useState('');
  const [temperature, setTemperature] = useState('');
  const [soilPh, setSoilPh] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPrediction(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select an image file first.");
      return;
    }

    if (!humidity || !temperature || !soilPh) {
      setError("Please fill in humidity, temperature, and soil pH.");
      return;
    }

    setLoading(true);
    setError(null);
    setPrediction(null);

    const formData = new FormData();
    formData.append('image', file); // ✅ match Flask expected key
    formData.append('humidity', humidity);
    formData.append('temperature', temperature);
    formData.append('soil_ph', soilPh);

    try {
      const response = await fetch('http://192.168.0.101:5000/predict', {
        method: 'POST',
        body: formData,
      });

      const text = await response.text();
      console.log("Raw response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid response from server (not JSON).");
      }

      if (!response.ok) {
        throw new Error(data.message || `Server error: ${response.statusText}`);
      }

      const diseaseDetails = tomatoDiseases.find(
        (d) => d.name.toLowerCase() === data.prediction?.disease?.toLowerCase()
      );

      setPrediction({ ...data, details: diseaseDetails });
    } catch (err: any) {
      console.error("API Call failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Prediction failed. The server might be down. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setPrediction(null);
    setError(null);
    setHumidity('');
    setTemperature('');
    setSoilPh('');
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">AI Disease Detection</h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
          Upload an image of a tomato leaf and enter environmental data to get instant disease analysis.
        </p>
      </div>

      <div className="mt-10 bg-white p-8 rounded-xl shadow-lg">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-2 text-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="mx-auto h-48 w-auto rounded-md"
                  />
                ) : (
                  <>
                    <UploadIcon />
                    <div className="flex text-sm text-gray-600 justify-center">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={handleFileChange}
                          accept="image/png, image/jpeg"
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                  </>
                )}
              </div>
            </div>
            {preview && (
              <button
                onClick={handleClear}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Clear Image
              </button>
            )}
          </div>

          <div className="space-y-4 text-center">
            {/* ✅ Added Tabular Input Fields */}
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Humidity"
                value={humidity}
                onChange={(e) => setHumidity(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Temperature"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Soil pH"
                value={soilPh}
                onChange={(e) => setSoilPh(e.target.value)}
                className="border p-2 rounded"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!file || loading}
              className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Predicting..." : "Get Prediction"}
            </button>
            {loading && <Loader text="Analyzing leaf..." />}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>
        </div>
      </div>

      {prediction && (
        <div className="mt-10 bg-white p-8 rounded-xl shadow-lg animate-fade-in-up">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Prediction Result
          </h2>
          <div className="text-center border-b pb-4 mb-4">
            <p className="text-lg text-gray-600">Detected Disease:</p>
            <p className="text-3xl font-bold text-green-600">
              {prediction.prediction?.disease}
            </p>
            <p className="mt-2 text-md text-gray-500">
              Confidence:{" "}
              <span className="font-semibold">
                {prediction.prediction?.confidence?.toFixed(2)}%
              </span>
            </p>
          </div>
          {prediction.details && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-2">
                <PreventionIcon />
                <span className="ml-2">Recommended Prevention</span>
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {prediction.details.prevention.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PredictPage;
