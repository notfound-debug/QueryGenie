# 🧞‍♂️ QueryGenie

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/AI%20Service-Python-3776AB?logo=python&logoColor=white)
![Groq](https://img.shields.io/badge/LLM-Llama3%20(Groq)-F05032)

**QueryGenie** is a full-stack tool that translates natural language questions into executable SQL queries. It leverages **Llama-3 (via Groq)** to bridge the gap between non-technical users and complex databases, featuring a secure, sandboxed execution environment and a UI.

<img width="1920" height="1080" alt="Screenshot (92)" src="https://github.com/user-attachments/assets/cb50bf82-af09-4d53-87f7-8c78ad636e39" />


## ⚡ Quick Start

### 1. Backend (Node.js & Database)
```bash
cd backend
npm install
node setup_db.js   # 1. Create SQLite DB
node server.js     # 2. Start API (Port 5000)
````

### 2\. AI Service (Python)

Create a `.env` file in `ai_service/` with your key: `GROQ_API_KEY=gsk_...`

```bash
cd ai_service
pip install groq python-dotenv
```

### 3\. Frontend (React)

```bash
cd frontend
npm install
npm run dev        # Start UI (Port 5173)
```

## 🏗️ Architecture

  * **Frontend:** React + Vite (Custom CSS Theme)
  * **Backend:** Node.js + Express
  * **AI Engine:** Python Microservice + Groq API
  * **Data:** SQLite (Read-Only Execution)

## 📂 Project Structure

```text
QueryGenie/
├── ai_service/          # Python SQL Generator (Llama-3)
├── backend/             # Node.js API & SQLite DB
└── frontend/            # React Interface
```

## 📝 Example Queries

  * *"Show me all electronics"*
  * *"Total sales in the West region"*
  * *"List top 3 most expensive products"*

-----

*Developed using Llama-3 and Groq.*

```
```
