export default function Investment() {
  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white py-20">
      <div className="max-w-6xl mx-auto px-8">
        <h1 className="text-6xl font-bold mb-4 text-center">Investment Overview</h1>
        <p className="text-3xl text-cyan-400 text-center mb-16">$150,000 Antler Pakistan Seed Round</p>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
          <div className="glass p-10 rounded-3xl text-center">
            <div className="text-5xl font-bold mb-2">$150K</div>
            <div className="text-zinc-400">Seed Funding</div>
          </div>
          <div className="glass p-10 rounded-3xl text-center">
            <div className="text-5xl font-bold mb-2">18</div>
            <div className="text-zinc-400">Months Runway</div>
          </div>
          <div className="glass p-10 rounded-3xl text-center">
            <div className="text-5xl font-bold mb-2">Month 22</div>
            <div className="text-zinc-400">Projected Break-even</div>
          </div>
        </div>

        <div className="glass p-10 rounded-3xl text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Equity Structure</h3>
          <p className="text-zinc-300">
            70% Founders (17.5% each) • 20% Investor Pool • 10% ESOP<br />
            Revenue Model: SaaS Subscriptions + Pay-Per-Report
          </p>
        </div>
      </div>
    </div>
  );
}