'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [demoFile, setDemoFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleDemoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDemoFile(file);
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        setResult({
          confidence: 96,
          status: "AUTHENTIC",
          details: "No synthetic artifacts detected. High forensic integrity. Court-admissible.",
          artifacts: [
            "Natural facial micro-movements detected",
            "Consistent audio spectrogram patterns",
            "Lighting & shadow analysis passed",
            "Metadata integrity verified"
          ]
        });
      }, 2800);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white">
      {/* Hero */}
      <section className="min-h-[80vh] flex items-center">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Defending Truth<br />in the Courtroom
          </h1>
          <p className="text-2xl text-zinc-300 max-w-3xl mx-auto mb-12">
            AI-powered deepfake detection platform delivering court-admissible forensic reports for Pakistan’s legal professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-white text-black font-semibold text-xl rounded-3xl hover:scale-105 transition-all"
            >
              Try Live Demo
            </button>
            <Link 
              href="/board"
              className="px-12 py-5 border border-white rounded-3xl text-xl hover:bg-white/10 transition flex items-center justify-center"
            >
              Meet Our Board
            </Link>
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section id="demo" className="py-28">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl font-bold mb-12">Live Forensic Demo</h2>
          <div className="glass rounded-3xl p-12">
            <label htmlFor="demo-upload" className="cursor-pointer block border-2 border-dashed border-white/20 hover:border-white/50 rounded-2xl p-20 transition">
              <div className="text-7xl mb-6">📤</div>
              <p className="text-2xl font-medium">Drop your evidence file here</p>
            </label>
            <input type="file" id="demo-upload" className="hidden" onChange={handleDemoUpload} accept="image/*,video/*,audio/*" />

            {demoFile && (
              <div className="mt-12 p-8 bg-black/40 rounded-2xl border border-white/10 text-left">
                {analyzing ? (
                  <div className="py-16 flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-6"></div>
                    <p>Analyzing with multimodal AI...</p>
                  </div>
                ) : result && (
                  <div className="space-y-6 text-center">
                    <div className="text-5xl font-bold text-emerald-400">{result.status}</div>
                    <div className="text-3xl">{result.confidence}% Confidence</div>
                    <p className="text-zinc-400">{result.details}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-16 border-t border-white/10 text-center text-zinc-500">
        © 2026 ForensiLens AI Private Limited • CS-4001 Professional Practices in IT Project
      </footer>
    </div>
  );
}