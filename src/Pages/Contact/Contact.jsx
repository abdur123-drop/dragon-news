import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const contacts = [
    { icon: "📧", label: "General Enquiries", value: "mohammedrahim516@gmail.com" },
    { icon: "📞", label: "Newsroom Hotline", value: "+880 1859164630" },
    { icon: "📍", label: "Headquarters", value: "Bashurhat, Companiganj, Noakhali" },
  ];

  const socials = [
    { icon: "𝕏", label: "Twitter / X", handle: "@dragonnews", link: "https://x.com/abdur_rahi1032" },
    { icon: "f", label: "Facebook", handle: "Dragon News", link: "https://www.facebook.com/Stella.Yeo.82" },
    { icon: "📷", label: "Instagram", handle: "@dragonnews", link: "https://www.instagram.com/orvolifestyle/" },
  ];

  return (
    <motion.div initial={{x: -180}} animate={{x: 0}} transition={{ duration: 0.4 }} className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans">

      {/* ── Header ── */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-10 text-center">
        <span className="text-2xl mb-3 block">📡</span>
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-3"
          style={{ fontFamily: "'Georgia', serif" }}>
          Get In <span className="text-orange-500">Touch</span>
        </h1>
        <div className="w-12 h-1 bg-orange-500 rounded mx-auto mb-5" />
        <p className="text-neutral-400 text-base max-w-xl mx-auto">
          Whether you have a news tip, a press enquiry, or just want to reach our team — we read every message.
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-8">

        {/* ── Form ── */}
        <div className="bg-[#111] border border-neutral-800 rounded-2xl p-6">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-3">
              <span className="text-4xl">✅</span>
              <h3 className="text-white font-bold text-lg">Message Sent!</h3>
              <p className="text-neutral-400 text-sm">We'll get back to you within 24 hours.</p>
              <button
                onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                className="mt-3 text-orange-500 text-sm underline underline-offset-2">
                Send another
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <h2 className="text-white font-bold text-base mb-1">Send Us a Message</h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-500 mb-1 block">Name</label>
                  <input name="name" value={form.name} onChange={handle}
                    placeholder="Your name"
                    className="w-full bg-[#1a1a1a] border border-neutral-700 focus:border-orange-500 rounded-lg px-3 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-neutral-500 mb-1 block">Email</label>
                  <input name="email" value={form.email} onChange={handle}
                    placeholder="you@email.com" type="email"
                    className="w-full bg-[#1a1a1a] border border-neutral-700 focus:border-orange-500 rounded-lg px-3 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-colors" />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-500 mb-1 block">Subject</label>
                <select name="subject" value={form.subject} onChange={handle}
                  className="w-full bg-[#1a1a1a] border border-neutral-700 focus:border-orange-500 rounded-lg px-3 py-2.5 text-sm text-white outline-none transition-colors">
                  <option value="">Select a topic…</option>
                  <option>News Tip</option>
                  <option>Press Enquiry</option>
                  <option>Advertising</option>
                  <option>General Question</option>
                  <option>Correction Request</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-neutral-500 mb-1 block">Message</label>
                <textarea name="message" value={form.message} onChange={handle}
                  rows={4} placeholder="Write your message here…"
                  className="w-full bg-[#1a1a1a] border border-neutral-700 focus:border-orange-500 rounded-lg px-3 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-colors resize-none" />
              </div>

              <button onClick={submit}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm py-3 rounded-lg transition-colors">
                Send Message →
              </button>
              <p className="text-neutral-600 text-xs text-center">We reply within 24 hours on business days.</p>
            </div>
          )}
        </div>

        {/* ── Right panel ── */}
        <div className="flex flex-col gap-5">

          {/* Contact info */}
          <div className="bg-[#111] border border-neutral-800 rounded-2xl p-6">
            <h2 className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-orange-500 inline-block" /> Contact Info
            </h2>
            <div className="flex flex-col gap-4">
              {contacts.map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{icon}</span>
                  <div>
                    <p className="text-neutral-500 text-xs">{label}</p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="bg-[#111] border border-neutral-800 rounded-2xl p-6">
            <h2 className="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-orange-500 inline-block" /> Find Us On
            </h2>
            <div className="flex flex-col gap-3">
              {socials.map(({ icon, label, handle, link }) => (
                <Link key={label} target="_blank" to={link}>
                <div 
                  className="flex items-center justify-between border border-neutral-800 hover:border-orange-500/50 rounded-lg px-4 py-3 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-orange-500/10 rounded-full flex items-center justify-center text-sm font-bold text-orange-500">{icon}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{label}</p>
                      <p className="text-neutral-500 text-xs">{handle}</p>
                    </div>
                  </div>
                  <span className="text-neutral-600 group-hover:text-orange-500 transition-colors text-sm">↗</span>
                </div></Link>
              ))}
            </div>
          </div>

          {/* Tip note */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5 flex gap-3">
            <span className="text-xl flex-shrink-0">🛡️</span>
            <div>
              <p className="text-orange-400 font-bold text-sm mb-1">Submitting a Tip?</p>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Your identity is always protected. For sensitive tips, use our encrypted email at <span className="text-orange-400">tips@dragonnews.com</span>.
              </p>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
