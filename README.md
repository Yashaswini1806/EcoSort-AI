
# 🌱 EcoSort AI — Smart Waste Segregation Assistant

EcoSort AI is a web-based waste segregation assistant designed to encourage responsible waste disposal and support **United Nations Sustainable Development Goal 12: Responsible Consumption and Production**.

The application helps users identify waste categories through text-based classification and provides appropriate disposal recommendations.

## 🎯 Problem Statement

Improper waste segregation leads to environmental pollution, inefficient recycling and increased landfill waste. Many people are unsure how to categorize everyday waste and dispose of it correctly.

EcoSort AI aims to make waste segregation simpler and more accessible.

## ✨ Features

- **Waste Classification:** Enter a waste item's name to identify its category using a rule-based classifier.
- **Disposal Recommendations:** Displays the appropriate waste bin and disposal guidance.
- **Image Upload:** Allows users to upload and preview waste images.
- **Backend API:** FastAPI endpoint receives uploaded images.
- **Responsive Interface:** User-friendly React interface.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Python, FastAPI |
| API Server | Uvicorn |
| Version Control | Git and GitHub |

## 📁 Project Structure

```text
EcoSort-AI/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── classifier.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

- Python 3.11 or compatible version
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Yashaswini1806/EcoSort-AI.git
cd EcoSort-AI
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

### 3. Start the backend

Open another terminal:

```bash
cd backend
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
python -m uvicorn main:app --reload --port 8000
```

API documentation:

`http://127.0.0.1:8000/docs`

## ⚠️ Current Implementation and Limitations

- Text classification currently uses predefined rules and keywords; it is not a trained machine learning classifier.
- Image upload and preview are supported.
- The FastAPI backend receives image uploads but does not yet perform AI-based image classification.
- The uploaded image is not currently processed into a waste category by the backend.

## 🔮 Future Scope

- Integrate a trained deep learning model for image-based waste classification.
- Improve classification accuracy across different waste materials.
- Add support for more waste categories.
- Provide location-based recycling centre recommendations.
- Develop a waste management analytics dashboard.
- Add educational content about sustainable waste disposal.

## 🌍 Sustainable Development Goal

**SDG 12 — Responsible Consumption and Production**

EcoSort AI aims to promote responsible waste disposal, improve awareness of waste segregation and encourage sustainable practices.

## 👩‍💻 Author

**Yashaswini Rao**

GitHub: [Yashaswini1806](https://github.com/Yashaswini1806)

---

*EcoSort AI — Making responsible waste segregation easier.*
