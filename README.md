# 🌍 Data-Driven Air Quality Impact on Respiratory Disease

An AI-powered web application that analyzes air quality, predicts pollution levels using machine learning, and provides interactive environmental insights.

## 🚀 Live Demo

**Explore the deployed application:**

[Click Here to Open AQI Prediction Dashboard](https://data-driven-air-quality-impact-on-r.vercel.app/)

## 📌 Project Overview

Air pollution is one of the major environmental challenges affecting public health. This project uses machine learning, data analysis, and interactive visualization to study air quality patterns and explore their potential impact on respiratory health.

The application provides air quality predictions, real-time environmental information, and geographical visualizations through an interactive web dashboard.

## ✨ Key Features

- 🔐 User Registration and Login
- 🤖 Machine Learning-Based Air Quality Prediction
- 📊 Interactive Dashboard and Data Visualization
- 🌤️ Real-Time Weather Information
- 🌍 Live Air Quality Monitoring
- 🗺️ Interactive Air Quality Maps
- 📈 Machine Learning Model Performance Comparison
- 🧠 AI-Powered Environmental Insights

## 🧠 Machine Learning

Multiple machine learning algorithms are used to analyze and predict air quality.

### Evaluation Metrics

- Mean Absolute Error (MAE)
- Mean Squared Error (MSE)
- R² Score

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Leaflet

### Backend
- Python
- Flask
- REST API
- SQLite

### Machine Learning & Data Analysis
- Python
- Pandas
- NumPy
- Scikit-learn
- Matplotlib
- Seaborn

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Version Control:** GitHub

### External APIs
- OpenWeather API
- AQICN API
- Google Gemini API

## 🏗️ Project Structure

```text
Data-Driven-Air-Quality-Impact-On-Respiratory-Disease/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── app.py
│   ├── requirements.txt
│   └── models/
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Avneesh-Chaurasia/Data-driven-Air-Quality-Impact-On-Respiratory-Disease.git

cd Data-driven-Air-Quality-Impact-On-Respiratory-Disease
```

### 2. Backend Setup

```bash
cd Backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside the Backend directory:

```env
OPENWEATHER_API_KEY=your_openweather_api_key
AQICN_TOKEN=your_aqicn_token
GEMINI_API_KEY=your_gemini_api_key
```

Run the backend:

```bash
python app.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Configure the frontend `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local application at:

```text
http://localhost:5173
```

## 🌐 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Source Code | GitHub |

## 📊 Model Evaluation

| Metric | Description |
|---|---|
| MAE | Average absolute prediction error |
| MSE | Average squared prediction error |
| R² Score | Explains the variation captured by the model |

## 🔮 Future Improvements

- Improve prediction accuracy using advanced ML and DL algorithms.
- Add historical air quality trend analysis.
- Integrate additional environmental datasets.
- Enhance geographical pollution visualization.
- Add explainable AI using SHAP.
- Provide personalized environmental insights.

## 👨‍💻 Author

**Avneesh Chaurasia**

- GitHub: [@Avneesh-Chaurasia](https://github.com/Avneesh-Chaurasia)

---

⭐ If you find this project useful, don't forget to star the repository!
