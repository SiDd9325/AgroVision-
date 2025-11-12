# AgroVision - Frontend Application

Welcome to AgroVision! This is the frontend part of the tomato disease detection application, built with React and Tailwind CSS. This document will guide you on how to connect this frontend to a Python Flask backend for prediction functionality.

## Frontend Overview

The frontend is a single-page application (SPA) with three main sections:

1.  **Home**: A landing page with information about common tomato diseases.
2.  **Predict**: An interactive page where users can upload an image of a tomato leaf to get a disease prediction from the backend.
3.  **Explore**: A page showing a map of major tomato-growing regions in India.

The application is built as a single `index.html` and `index.tsx` file for simplicity, requiring no complex build setup.

---

## Connecting to a Flask Backend

The `Predict` page is designed to send an image file to a backend server and display the returned prediction. Here’s how to set up a basic Flask API that can work with this frontend.

### Step 1: Set up your Python Environment

First, make sure you have Python installed. Then, create a project folder and set up a virtual environment.

```bash
# Create a new directory for your backend
mkdir agrovison-backend
cd agrovison-backend

# Create and activate a virtual environment
python -m venv venv
# On Windows:
# venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate
```

### Step 2: Install Flask and Flask-Cors

You will need `Flask` to create the web server and `Flask-Cors` to handle Cross-Origin Resource Sharing (CORS), which is necessary for your frontend (running on one domain/port) to communicate with your backend (running on another).

```bash
pip install Flask Flask-Cors Pillow
```
*(We also install `Pillow` as it's very useful for handling images in Python).*

### Step 3: Create the Flask API file

Create a file named `app.py` in your `agrovison-backend` directory. This will be your main server file.

Below is a starter template for `app.py`. It sets up the required `/api/predict` endpoint. You will need to add your machine learning model loading and prediction logic inside this file.

```python
# app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
# from PIL import Image # Uncomment if you need to process the image
# import your_model_loader # e.g., from tensorflow.keras.models import load_model
# import numpy as np

# --- 1. INITIALIZATION ---
app = Flask(__name__)

# Apply CORS to your app to allow requests from the frontend
# For development, you can allow all origins. For production, restrict it.
CORS(app) 

# --- 2. LOAD YOUR MODEL (do this once on startup) ---
# model = load_model('path/to/your/model.h5')
# print("✅ Model loaded successfully!")


# --- 3. DEFINE THE PREDICTION ENDPOINT ---
@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Endpoint to receive an image and return a disease prediction.
    """
    # Check if a file was sent in the request
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in the request'}), 400

    file = request.files['file']

    # Check if the file is empty
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if file:
        # --- 4. YOUR PREDICTION LOGIC GOES HERE ---
        # For example:
        # 1. Read the image from the file stream
        # img = Image.open(file.stream).convert('RGB')
        # img = img.resize((128, 128)) # Resize to your model's expected input size
        #
        # 2. Convert image to numpy array and preprocess
        # img_array = np.array(img) / 255.0
        # img_array = np.expand_dims(img_array, axis=0) # Add batch dimension
        #
        # 3. Make a prediction
        # prediction_result = model.predict(img_array)
        #
        # 4. Process the result to get disease name and confidence
        # disease_index = np.argmax(prediction_result)
        # confidence = float(np.max(prediction_result))
        # disease_name = YOUR_CLASS_LABELS[disease_index] # Replace with your class labels array

        # --- 5. MOCK RESPONSE (DELETE THIS IN YOUR IMPLEMENTATION) ---
        # This is a placeholder response. Replace it with your actual model output.
        disease_name = "Late Blight"
        confidence = 0.92

        # ------------------------------------------------------------------

        # Format the response as JSON
        response = {
            'disease': disease_name,
            'confidence': confidence
        }
        
        return jsonify(response)

    return jsonify({'error': 'An unknown error occurred'}), 500


# --- 6. RUN THE FLASK APP ---
if __name__ == '__main__':
    # Use port 5000 for development
    app.run(debug=True, port=5000)

```

### Step 4: Run the Flask Server

With your `venv` activated, run the server from your terminal:

```bash
python app.py
```

You should see output indicating the server is running, something like:

```
 * Running on http://127.0.0.1:5000/ (Press CTRL+C to quit)
```

### Step 5: Update Frontend API Endpoint (If Necessary)

The frontend `fetch` call in `index.tsx` is set to `/api/predict`. This works if you are serving the frontend and backend from the same domain.

However, during local development, your frontend is likely running on a different port (e.g., from a Live Server extension). In this case, you must provide the full URL to your Flask API.

Open `index.tsx`, find the `PredictPage` component, and update the `fetch` URL:

```javascript
// In index.tsx, inside the handleSubmit function of PredictPage

// Change this:
const response = await fetch('/api/predict', { /* ... */ });

// To this:
const response = await fetch('http://127.0.0.1:5000/api/predict', { /* ... */ });
```

### Summary of Connection Flow

1.  The user selects an image and clicks "Get Prediction" on the React frontend.
2.  A `POST` request is sent to `http://127.0.0.1:5000/api/predict` with the image file in `FormData`.
3.  The Flask server, running on port 5000, receives the request at the `/api/predict` route.
4.  `CORS(app)` allows the request to be processed.
5.  Your prediction logic processes the image and generates a result.
6.  The Flask server returns a JSON response like: `{"disease": "Late Blight", "confidence": 0.92}`.
7.  The React frontend receives this JSON, updates its state, and displays the result to the user.

You are now ready to integrate your own machine-learning model into the Flask `app.py` file!
