# 🌍 Data-Driven Air Quality Impact on Respiratory Disease

An AI-powered web application that analyzes air quality, predicts pollution levels using machine learning, and provides interactive environmental insights.

## 🚀 [Live Demo](https://data-driven-air-quality-impact-on-r.vercel.app/)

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
---

<table>
  <tr>
    <th align="center">Dashboard</th>
    <th align="center">Result</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./Screenshot/Screenshot from 2026-05-04 21-17-02.png" width="100%" />
    </td>
    <td align="center">
      <img src="./Screenshot/Screenshot from 2026-05-04 21-17-32.png" width="100%" />
    </td>
  </tr>
</table>
---

## 🧠 Machine Learning

Multiple machine learning algorithms are used to analyze, train, test and evaluate the models performance.

## 📊 Evaluation Metrics

![MAE](https://img.shields.io/badge/MAE-Mean_Absolute_Error-4C9AFF?style=for-the-badge)
![MSE](https://img.shields.io/badge/MSE-Mean_Squared_Error-8B5CF6?style=for-the-badge)
![R2](https://img.shields.io/badge/R%C2%B2-Score-10B981?style=for-the-badge)

## 🛠️ Technology Stack

### 🎨 Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)

### ⚙️ Backend
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![REST API](https://img.shields.io/badge/REST_API-009688?style=for-the-badge)

### 🤖 Machine Learning & Data Analysis
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)
![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=for-the-badge)
![Seaborn](https://img.shields.io/badge/Seaborn-4C72B0?style=for-the-badge)

### 🚀 Deployment & Version Control
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

### 🌐 External APIs
![OpenWeather](https://img.shields.io/badge/OpenWeather-EB6E4B?style=for-the-badge)
![AQICN](https://img.shields.io/badge/AQICN-4CAF50?style=for-the-badge)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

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
