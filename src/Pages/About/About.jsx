import { Link } from "react-router";
import { motion } from "motion/react"

export default function About() {
  const values = [
    { icon: "🔥", title: "Fearless Reporting", desc: "We chase every story wherever it leads, no matter how uncomfortable." },
    { icon: "⚖️", title: "Radical Accuracy", desc: "Every claim is verified. Corrections published publicly, always." },
    { icon: "🔒", title: "Editorial Independence", desc: "No advertiser or political entity tells us what to print." },
  ];

  const team = [
    { name: "Abdur Rahim", role: "Web-Developer", emoji: "🧑‍💼" },
    { name: "Abir", role: "Senior-Web-Developer", emoji: "📰" },
    { name: "Abdur Rehman", role: "Senior-Web-Developer", emoji: "🌍" },
  ];

  return (
    <motion.div initial={{x: -180}} animate={{x: 0}} transition={{ duration: 0.4 }} className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans">

      {/* ── Hero ── */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-10 text-center">
        <span className="text-2xl mb-3 block">🐉</span>
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-3"
          style={{ fontFamily: "'Georgia', serif" }}>
          About <span className="text-orange-500">Us</span>
        </h1>
        <div className="w-12 h-1 bg-orange-500 rounded mx-auto mb-5" />
        <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          Dragon News was founded on one belief — the truth, no matter how uncomfortable,
          deserves to be told with fire and zero compromise. We are fiercely independent,
          reader-funded, and beholden to no one.
        </p>
      </section>

      {/* ── Stats ── */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-3 gap-4">
          {[["12M+", "Monthly Readers"], ["180+", "Countries"], ["2014", "Founded"]].map(([val, label]) => (
            <div key={label} className="bg-[#111] border border-neutral-800 border-t-2 border-t-orange-500 rounded-xl p-5 text-center">
              <p className="text-3xl font-black text-orange-500 mb-1" style={{ fontFamily: "'Georgia', serif" }}>{val}</p>
              <p className="text-neutral-500 text-xs uppercase tracking-widest">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Values ── */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <h2 className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-5 flex items-center gap-2">
          <span className="w-8 h-px bg-orange-500 inline-block" /> What We Stand For
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {values.map(({ icon, title, desc }) => (
            <div key={title}
              className="bg-[#111] border border-neutral-800 rounded-xl p-5 hover:border-orange-500/50 transition-colors">
              <span className="text-2xl mb-3 block">{icon}</span>
              <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-5 flex items-center gap-2">
          <span className="w-8 h-px bg-orange-500 inline-block" /> Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {team.map(({ name, role, emoji }) => (
            <div key={name}
              className="bg-[#111] border border-neutral-800 rounded-xl p-5 flex items-center gap-4 hover:border-orange-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-xl flex-shrink-0">
                {emoji}
              </div>
              <div>
                <p className="text-white font-bold text-sm">{name}</p>
                <p className="text-orange-500 text-xs">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tip CTA ── */}
      <section className="border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg">Got a tip?</p>
            <p className="text-neutral-400 text-sm">Your identity is always protected.</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
              Submit a Tip
            </button>
            <Link to={'/contact'}><button className="border cursor-pointer border-neutral-700 hover:border-orange-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
              Contact Us
            </button></Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
