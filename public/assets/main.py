from fastapi import FastAPI
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class User(BaseModel):
    username: str
    password: str

@app.post("/auth")
async def authenticate(user: User):
    # Simulate user authentication
    if user.username == "admin" and user.password == "password":
        return {"token": "abc123"}
    else:
        return PlainTextResponse("Invalid credentials", status_code=401)

@app.get("/protected")
async def protected_endpoint():
    return {"message": "Hello from protected endpoint"}