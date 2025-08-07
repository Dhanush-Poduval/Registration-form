from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models import RegistrationData

app = FastAPI()

# Allow requests from your Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001"],  # frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register")
async def register(data: RegistrationData):
    
   

    # Validation: SRM email check
    if not data.srmEmail.endswith("@srmist.edu.in"):
        raise HTTPException(status_code=400, detail="Invalid SRM email.")

    # For now, just log it
    print("Received registration data:")
    print(data)

    return {"message": "Registration successful! Check your email soon."}

