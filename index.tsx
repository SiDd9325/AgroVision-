import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const Index: React.FC = () => {
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        // ✅ Step 1: Check if API is healthy
        const healthRes = await fetch("https://agrovision-backend-20xk.onrender.com/health");
        const healthData = await healthRes.json();

        if (!healthRes.ok || healthData.status !== "ok") {
          console.warn("⚠️ API not healthy or model not loaded.");
          return;
        }

        // ✅ Step 2: Send a test prediction using a sample image
        const sampleUrl = "/sample.jpg"; // must exist in /public folder
        const img = await fetch(sampleUrl);
        if (!img.ok) {
          setError("⚠️ sample.jpg not found in public folder.");
          return;
        }

        const blob = await img.blob();
        const formData = new FormData();
        formData.append("image", blob, "sample.jpg");

        const predictRes = await fetch("https://agrovision-backend-20xk.onrender.com/predict-auto", {
          method: "POST",
          body: formData,
        });

        const data = await predictRes.json();

        if (predictRes.ok) {
          setResult(data);
        } else {
          setError(`Prediction failed: ${data.message || "Unknown error"}`);
        }
      } catch (err) {
        console.error(err);
        setError("Could not connect to Render API.");
      }
    })();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "20px",
        fontFamily: "'Inter', sans-serif",
        color: "#333",
      }}
    >
      {/* Your main app */}
      <div style={{ width: "100%", maxWidth: "1200px" }}>
        <App />
      </div>

      {/* Optional prediction output */}
      {error && (
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#fee2e2",
            color: "#b91c1c",
            padding: "12px 20px",
            borderRadius: "8px",
            maxWidth: "800px",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          style={{
            marginTop: "40px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            padding: "20px 25px",
            maxWidth: "800px",
            width: "100%",
            textAlign: "left",
          }}
        >
          <h3
            style={{
              fontSize: "1.3rem",
              fontWeight: "600",
              color: "#15803d",
              marginBottom: "10px",
            }}
          >
            Prediction Result
          </h3>
          {result.prediction ? (
            <>
              <p style={{ fontSize: "1.1rem" }}>
                <strong>Disease:</strong> {result.prediction.disease}
              </p>
              <p style={{ fontSize: "1.1rem" }}>
                <strong>Confidence:</strong>{" "}
                {result.prediction.confidence.toFixed(2)}%
              </p>
            </>
          ) : (
            <p>No prediction data available.</p>
          )}

          <details style={{ marginTop: "15px" }}>
            <summary
              style={{
                cursor: "pointer",
                color: "#2563eb",
                fontWeight: 500,
              }}
            >
              View Full JSON Result
            </summary>
            <pre
              style={{
                backgroundColor: "#f3f4f6",
                padding: "10px",
                borderRadius: "8px",
                overflowX: "auto",
                fontSize: "0.9rem",
                marginTop: "10px",
              }}
            >
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
};

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <Index />
    </React.StrictMode>
  );
}
