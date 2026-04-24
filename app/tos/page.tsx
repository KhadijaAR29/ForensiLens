export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white py-20">
      <div className="max-w-4xl mx-auto px-8">
        <h1 className="text-6xl font-bold mb-12">Terms of Service</h1>
        <p className="text-zinc-400 mb-16">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-12 text-lg leading-relaxed">
          <section>
            <h2 className="text-3xl font-semibold mb-6">1. Introduction</h2>
            <p>ForensiLens AI is an AI-powered deepfake evidence detection platform... (full text as before)</p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-6">2. Limitation of Liability</h2>
            <p className="font-medium">Total liability capped at the greater of fees paid in last 12 months or PKR 50,000.</p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-6">3. Acceptable Use Policy</h2>
            <p>Permitted for lawful legal proceedings only. Prohibited: fabricating evidence, CSAM, reverse-engineering, etc.</p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-6">4. Data Privacy</h2>
            <p>Evidence files encrypted with AES-256, retained max 90 days, never used for training without consent.</p>
          </section>
        </div>
      </div>
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-8 text-center text-zinc-500">
          © 2026 ForensiLens AI Private Limited • CS-4001 Professional Practices in IT Project<br />
          FAST-NUCES Lahore • Spring 2026
        </div>
      </footer>
    </div>
    
  );
}