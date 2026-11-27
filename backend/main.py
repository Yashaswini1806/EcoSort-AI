
from fastapi import FastAPI, UploadFile, File, HTTPException

app = FastAPI(
    title="EcoSort AI Backend",
    version="0.1.0"
)


@app.get("/")
async def home():
    return {
        "message": "Welcome to EcoSort AI Backend",
        "status": "running"
    }


@app.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image file."
        )

    return {
        "status": "received",
        "filename": file.filename,
        "message": "Image received successfully. AI classification is not integrated yet."
    }
