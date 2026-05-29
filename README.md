# Cohere React Chatbot

This project runs chatbot from a React frontend instead of Swagger.

## Important

Your API key should stay only in:

```text
backend/.env
```

Never put API keys in React frontend.

## Backend

```bash
cd backend
pip3 install -r requirements.txt
python3 -m uvicorn one:app --reload
```

Backend runs on:

```text
http://127.0.0.1:8000
```

## Add Cohere key

Open:

```text
backend/.env
```

Replace:

```text
PASTE_YOUR_NEW_COHERE_API_KEY_HERE
```

with your Cohere API key.

Then restart backend:

```bash
CTRL + C
python3 -m uvicorn one:app --reload
```

## Frontend

Open second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```
