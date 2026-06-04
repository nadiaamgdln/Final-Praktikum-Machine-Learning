import ReactMarkdown from 'react-markdown';

interface ResultProps {
  result: {
    top_prediction: string;
    predictions: {
      class: string;
      confidence: number;
      probability: number;
    }[];
    ai_insight: string;
  };
}

export default function ResultCard({ result }: ResultProps) {
  return (
    <section className="card-glass relative overflow-hidden rounded-[36px] p-8 shadow-[0_40px_120px_rgba(15,23,42,0.32)] backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative space-y-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 rounded-full bg-sky-400/90 shadow-[0_0_12px_rgba(56,189,248,0.45)]" />
            <div className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">Hasil Prediksi Utama</div>
          </div>

          <div className="mt-4 text-4xl font-semibold tracking-tight text-white capitalize sm:text-5xl">{result.top_prediction.replace(/_/g, ' ')}</div>

          <div className="title-underline" />

          <div className="flex flex-wrap gap-3">
            {result.predictions.map((p, idx) => (
              <span key={idx} className="rounded-full bg-slate-800/90 px-4 py-2 text-sm font-semibold text-slate-100 shadow-sm shadow-cyan-500/10">
                {p.class}: <span className="text-base text-white">{p.confidence.toFixed(1)}%</span>
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold text-white">Informasi Spesies (AI Insights)</h3>
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-200">
              Detil AI
            </span>
          </div>
          <div className="prose-custom max-w-none text-slate-200 leading-relaxed whitespace-pre-wrap">
            <ReactMarkdown
              components={{
                h1: (props: any) => <h3 className="subheading" {...props} />,
                h2: (props: any) => <h4 className="subheading" {...props} />,
                h3: (props: any) => <h4 className="subheading" {...props} />,
                p: (props: any) => <p {...props} className="prose-paragraph" />,
                li: (props: any) => <li {...props} style={{marginBottom: '0.35rem'}} />,
              }}
            >
              {result.ai_insight}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </section>
  );
}
