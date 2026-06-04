import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from ml_service import InsectClassifier
from gemini_service import GeminiExpert


load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
ARTIFACT_DIR = BASE_DIR / "artifacts"

MODEL_PATH = ARTIFACT_DIR / "model_scripted.pt"
METADATA_PATH = ARTIFACT_DIR / "model_metadata.json"

app = FastAPI(
    title="Smart Insect Identifier & AI Insights",
    description="REST API untuk identifikasi serangga dan AI insights menggunakan Gemini.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

classifier = InsectClassifier(
    model_path=str(MODEL_PATH),
    metadata_path=str(METADATA_PATH)
)

try:
    gemini_expert = GeminiExpert(api_key=os.getenv("GEMINI_API_KEY"))
except Exception as e:
    print(f"[WARNING] Gemini tidak aktif: {e}")
    gemini_expert = None


@app.get("/")
def root():
    return {
        "message": "Smart Insect Identifier API is running",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": classifier is not None,
        "gemini_enabled": gemini_expert is not None
    }


@app.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File harus berupa gambar.")

    try:
        image_bytes = await file.read()

        predictions = classifier.predict(image_bytes, top_k=3)

        if not predictions:
            raise HTTPException(status_code=500, detail="Model tidak menghasilkan prediksi.")

        top_prediction = predictions[0]["class"]

        try:
            if gemini_expert is None:
                raise RuntimeError("Gemini API belum aktif atau API key belum tersedia.")

            ai_insight = gemini_expert.get_insect_info(top_prediction)

        except Exception as gemini_error:
            print(f"[WARNING] Gemini API error: {gemini_error}")

            ai_insight = (
                f"## Hasil Identifikasi\n\n"
                f"Sistem berhasil mengidentifikasi gambar sebagai **{top_prediction}**.\n\n"
                f"## Catatan\n\n"
                f"Informasi detail dari Gemini sedang tidak tersedia. "
                f"Kemungkinan penyebabnya adalah API key belum diatur, koneksi internet bermasalah, "
                f"atau layanan Gemini sedang sibuk/limit. Prediksi dari model lokal tetap berhasil ditampilkan."
            )

        return {
            "top_prediction": top_prediction,
            "predictions": predictions,
            "ai_insight": ai_insight
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Terjadi error pada server: {str(e)}")