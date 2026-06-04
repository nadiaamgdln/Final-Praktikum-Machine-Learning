# Smart Insect Identifier & AI Insights

Smart Insect Identifier & AI Insights adalah aplikasi berbasis Artificial Intelligence yang mampu mengidentifikasi spesies serangga dari gambar menggunakan Deep Learning dan memberikan informasi tambahan secara otomatis menggunakan Google Gemini. Sistem ini menggabungkan model klasifikasi citra berbasis EfficientNet-B3 dengan Gemini 2.5 Flash Lite untuk menghasilkan informasi seperti taksonomi, habitat, peran ekologis, dan fakta unik mengenai serangga yang terdeteksi.

## Fitur Utama

- Identifikasi spesies serangga menggunakan model EfficientNet-B3 berbasis PyTorch.
- Menampilkan prediksi utama beserta Top-3 prediction dan confidence score.
- Integrasi Gemini 2.5 Flash Lite untuk menghasilkan AI Insights.
- Menggunakan Google Search Grounding untuk meningkatkan relevansi informasi yang diberikan Gemini.
- Mendukung ThinkingConfig untuk menghasilkan jawaban yang lebih terstruktur.
- Fallback mechanism sehingga hasil prediksi tetap tersedia ketika layanan Gemini mengalami gangguan atau limit API.
- Antarmuka web modern menggunakan Next.js dan Tailwind CSS.
- Mendukung Markdown Rendering menggunakan React Markdown.

## Teknologi yang Digunakan

### Backend

- FastAPI
- PyTorch
- TorchScript
- Google GenAI SDK
- Pillow
- Python Dotenv

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- React Markdown

### AI & Machine Learning

- EfficientNet-B3 (Transfer Learning)
- Gemini 2.5 Flash Lite
- Google Search Grounding

---

## Model Information

| Parameter | Value |
|------------|------------|
| Model | EfficientNet-B3 |
| Framework | PyTorch |
| Input Size | 300 × 300 |
| Number of Classes | 118 |
| Best Validation Accuracy | 83.49% |
| Test Accuracy | 83.62% |
| Export Format | TorchScript (.pt) |

---

## Installation

### Prerequisites

Pastikan perangkat telah terinstall:

- Python 3.10+
- Node.js 18+
- npm
- Google AI Studio API Key

Google AI Studio:

https://aistudio.google.com

---

## Backend Setup

Masuk ke folder backend:

```bash
cd backend
```

Buat virtual environment:

```bash
python -m venv env
```

Aktifkan virtual environment:

### Windows

```bash
env\Scripts\activate
```

### Linux / macOS

```bash
source env/bin/activate
```

Install dependency:

```bash
pip install -r requirements.txt
```

Buat file `.env` pada folder backend:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Pastikan file berikut tersedia pada folder `backend/artifacts/`:

```text
artifacts/
├── model_scripted.pt
└── model_metadata.json
```

Jalankan backend:

```bash
uvicorn main:app --reload
```

Backend akan berjalan pada:

```text
http://127.0.0.1:8000
```

Dokumentasi API:

```text
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

Masuk ke folder frontend:

```bash
cd frontend
```

Install dependency:

```bash
npm install
```

Jalankan frontend:

```bash
npm run dev
```

Frontend akan berjalan pada:

```text
http://localhost:3000
```

---

## Alur Kerja Sistem

1. Pengguna mengunggah gambar serangga melalui frontend.
2. Gambar dikirim ke backend FastAPI.
3. Backend melakukan preprocessing gambar.
4. EfficientNet-B3 melakukan klasifikasi spesies serangga.
5. Hasil prediksi dikirim ke Gemini 2.5 Flash Lite.
6. Gemini menghasilkan AI Insights menggunakan ThinkingConfig dan Google Search Grounding.
7. Hasil prediksi dan AI Insights ditampilkan kepada pengguna.
8. Jika Gemini tidak tersedia, sistem tetap menampilkan hasil prediksi menggunakan fallback mechanism.

---

## API Endpoint

### Health Check

```http
GET /health
```

Contoh Response:

```json
{
  "status": "ok",
  "model_loaded": true,
  "gemini_enabled": true
}
```

### Analyze Image

```http
POST /analyze
```

Request:

```form-data
file: image.jpg
```

Contoh Response:

```json
{
  "top_prediction": "ladybug",
  "predictions": [
    {
      "class": "ladybug",
      "confidence": 82.39,
      "probability": 0.8239
    }
  ],
  "ai_insight": "..."
}
```

---

## Project Structure

```text
Final-ML-Lab-2026/
├── backend/
│   ├── artifacts/
│   │   ├── model_scripted.pt
│   │   └── model_metadata.json
│   ├── gemini_service.py
│   ├── ml_service.py
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── app/
│   ├── components/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── tailwind.config.ts
│
└── README.md
```

## Authors

Nadia Maghdalena

Informatics Undergraduate Student  
Universitas Syiah Kuala

## License

This project was developed for the Final Project of the Machine Learning Laboratory course.