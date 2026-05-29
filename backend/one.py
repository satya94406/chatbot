from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
import cohere
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

co = cohere.ClientV2(
    api_key=os.getenv("COHERE_API_KEY")
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "message": "Cohere AI chatbot backend running"
    }


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        response = co.chat(
            model="command-a-03-2025",
            messages=[
                {
                    "role": "user",
                    "content": request.message
                }
            ]
        )

        bot_reply = response.message.content[0].text

        return {
            "user_message": request.message,
            "bot_reply": bot_reply
        }

    except Exception as e:
        return {
            "error": str(e)
        }
