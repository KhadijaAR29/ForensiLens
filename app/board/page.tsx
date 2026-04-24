export default function Board() {
  const founders = [
    { name: "Fatima Tahir", role: "CEO & Chairperson", roll: "23L-0799" },
    { name: "Zainab Akram", role: "CTO", roll: "23L-0909" },
    { name: "Adeeba Haq", role: "COO", roll: "23L-2540" },
    { name: "Khadija A-Rahim", role: "CMO", roll: "23L-1008" },
  ];

  const externalDirectors = [
    { name: "Lumia Noman Qureshi", role: "Independent Director – Legal Focus", roll: "23L-0785" },
    { name: "Alizeh Awan", role: "Independent Director – Finance Focus", roll: "23L-0781" },
    { name: "Eman Naeem", role: "Independent Director – Strategy Focus", roll: "23F-0808" },
    { name: "Ayesha Shahid", role: "Independent Director – Governance Focus", roll: "23L-0589" },
    { name: "Dua Khurram", role: "Independent Director – Ethics Focus", roll: "23L-0726" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white py-20">
      <div className="max-w-6xl mx-auto px-8">
        <h1 className="text-6xl font-bold mb-4 text-center">Board of Directors</h1>
        <p className="text-2xl text-zinc-400 text-center mb-16">9-Member Board • Strong Governance & Founder Protection</p>

        {/* Company Structure Info */}
        <div className="glass p-10 rounded-3xl mb-16">
          <h2 className="text-3xl font-semibold mb-6">Company Structure</h2>
          <p className="text-zinc-300 mb-6">
            ForensiLens AI follows an <strong>Organic (Flat)</strong> structure in the founding stage, transitioning to a <strong>Matrix Structure</strong> as we grow.
          </p>
          <p className="text-zinc-400">
            Share Classes: Class A (Founders – 10 votes/share), Class B (Investors – 1 vote/share), ESOPs for future hires.
          </p>
        </div>

        {/* Founding Team */}
        <h3 className="text-3xl font-semibold mb-8 text-cyan-400">Founding C-Suite (Class A Shares)</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {founders.map((member) => (
            <div key={member.name} className="glass p-8 rounded-3xl card-hover">
              <div className="font-bold text-2xl mb-1">{member.name}</div>
              <div className="text-cyan-400 text-lg">{member.role}</div>
              <div className="text-sm text-zinc-500 mt-4">Roll No: {member.roll}</div>
            </div>
          ))}
        </div>

        {/* External Directors */}
        <h3 className="text-3xl font-semibold mb-8 text-cyan-400">External Independent Directors</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {externalDirectors.map((member) => (
            <div key={member.name} className="glass p-8 rounded-3xl card-hover">
              <div className="font-bold text-xl mb-1">{member.name}</div>
              <div className="text-zinc-400">{member.role}</div>
              <div className="text-sm text-zinc-500 mt-4">Roll No: {member.roll}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-sm text-zinc-500 max-w-2xl mx-auto">
          Governance Highlights: 75% supermajority for major decisions • CEO casting vote in deadlocks • 4-year founder vesting with 1-year cliff
        </div>
      </div>
    </div>
  );
}