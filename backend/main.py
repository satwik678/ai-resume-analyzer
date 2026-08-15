from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from services.resume_parser import extract_resume_text
from services.resume_analyzer import analyze_resume


app = FastAPI(title="AI Resume Analyzer API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@app.get("/")
def home():
    return {
        "message": "AI Resume Analyzer API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/api/resume/upload")
async def upload_resume(file: UploadFile = File(...)):
    allowed_extensions = {".pdf", ".docx"}

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file was provided."
        )

    file_extension = Path(file.filename).suffix.lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported."
        )

    file_path = UPLOAD_DIR / file.filename

    file_content = await file.read()

    with open(file_path, "wb") as buffer:
        buffer.write(file_content)

    try:
        resume_text = extract_resume_text(str(file_path))

    except Exception as error:
        file_path.unlink(missing_ok=True)

        raise HTTPException(
            status_code=500,
            detail=f"Could not extract resume text: {error}"
        )

    return {
        "filename": file.filename,
        "message": "Resume uploaded successfully",
        "text": resume_text
    }


@app.post("/api/resume/analyze")
async def analyze_uploaded_resume(file: UploadFile = File(...)):
    allowed_extensions = {".pdf", ".docx"}

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file was provided."
        )

    file_extension = Path(file.filename).suffix.lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported."
        )

    file_content = await file.read()

    temporary_path = UPLOAD_DIR / file.filename

    with open(temporary_path, "wb") as buffer:
        buffer.write(file_content)

    try:
        resume_text = extract_resume_text(str(temporary_path))
        analysis = analyze_resume(resume_text)

    except Exception as error:
        temporary_path.unlink(missing_ok=True)

        raise HTTPException(
            status_code=500,
            detail=f"Resume analysis failed: {error}"
        )

    return {
        "filename": file.filename,
        "analysis": analysis
    }