'use client';

import { useState } from 'react';
import ResultCard from '@/components/ResultCard';

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      e.currentTarget.value = '';
    }
  };

  const resetImage = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
  };

  const analyzeImage = async () => {
    if (!image) return;
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Terjadi kesalahan pada server');
      }

      setResult(data);
    } catch (error: any) {
      console.error('Gagal menganalisis gambar:', error);
      alert(error.message || 'Terjadi kesalahan saat menghubungi server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-noise relative min-h-screen overflow-hidden py-12 px-4 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-transparent" />
      <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-transparent" />
      <div className="pointer-events-none absolute right-0 top-44 h-80 w-80 rounded-full bg-transparent" />

      <div className="relative mx-auto flex max-w-4xl flex-col gap-10">
        {/* HERO */}
        <section className="py-0">
          <div className="card-glass relative overflow-hidden rounded-[42px] p-8 shadow-[0_50px_120px_rgba(15,23,42,0.55)]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-4 py-2 text-xs uppercase tracking-[0.26em] text-sky-200 shadow-[0_0_40px_rgba(56,189,248,0.04)]">
                LensArthropoda
              </div>
              <div className="max-w-3xl">
                <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  Lens<span className="text-sky-300">Arthropoda</span>
                </h1>
                <p className="mt-4 max-w-xl text-lg text-slate-300 sm:text-xl">
                  Kenali spesies serangga dan jelajahi wawasan menarik di baliknya.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* UPLOAD */}
        <section className="py-0">
          <div className="card-glass relative overflow-hidden rounded-[42px] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.35)]">
            <div className="relative space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-500/12 text-sky-200 shadow-[0_20px_60px_rgba(56,189,248,0.04)] ring-1 ring-sky-300/12">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-white">Unggah Foto Serangga</h2>
                    <div className="title-underline" />
                    <p className="text-sm text-slate-400">PNG, JPG, JPEG • maksimal 5MB</p>
                  </div>
                </div>
                {preview && (
                  <button
                    type="button"
                    onClick={resetImage}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900/90 text-slate-100 shadow-lg shadow-slate-950/30 transition hover:bg-slate-800/90"
                    aria-label="Hapus gambar"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>

              <label className={`relative z-10 flex h-72 w-full cursor-pointer flex-col items-center justify-center rounded-[32px] ${preview ? 'ring-2 ring-sky-400/24' : 'ring-1 ring-slate-700/30 hover:bg-slate-900/90'} transition-all duration-300`}>
                {preview ? (
                  <img src={preview} alt="Preview" className="h-full w-full object-contain rounded-[28px] p-2" />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 px-6 text-center">
                    <svg className="h-14 w-14 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                    <p className="text-lg font-semibold text-slate-100">Klik untuk pilih file</p>
                    <p className="text-sm text-slate-400">Tarik dan lepas gambar ke area ini</p>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>

              <button
                onClick={analyzeImage}
                disabled={!image || loading}
                className="w-full rounded-3xl bg-gradient-to-r from-sky-400 to-cyan-400 px-5 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/12 transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:from-slate-700 disabled:to-slate-800 disabled:text-slate-400"
              >
                {loading ? <span className="animate-pulse">Menganalisis...</span> : 'Analisis Serangga'}
              </button>
            </div>
          </div>
        </section>

        {result && <ResultCard result={result} />}
      </div>
    </main>
  );
}
