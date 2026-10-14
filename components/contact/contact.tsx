"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Check,
  Copy,
  Send,
} from "lucide-react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { profile } from "@/data/profile";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sentStatus, setSentStatus] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    // Format mailto link with prefilled details
    const subject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, "_blank");
    setSentStatus("Opening email client... Thank you for reaching out!");
    setTimeout(() => setSentStatus(null), 5000);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-slate-950/60 backdrop-blur-md"
    >
      <SectionContainer>
        <SectionHeading
          badge="Get in Touch"
          title="Let's build something"
          gradientTitle="intelligent together."
          description="Interested in collaborating on AI or full-stack software development, exploring an internship opportunity, or discussing a technical idea? I'd love to connect."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
          {/* Left: Interactive Quick Contact Form */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-8 backdrop-blur-2xl">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Send a Direct Message
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-400">
              Fill in your message below to connect instantly.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. Alex Smith"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Your Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Subject / Topic
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="e.g. Internship Opportunity / Project Collaboration"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Share details about what you'd like to discuss or collaborate on..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
              >
                <span>Send Message via Email</span>
                <Send size={15} className="transition group-hover:translate-x-1" />
              </button>

              {sentStatus && (
                <p className="mt-3 text-xs text-emerald-400 font-medium">
                  {sentStatus}
                </p>
              )}
            </form>
          </div>

          {/* Right: Direct Information & Copy Channels */}
          <div className="space-y-4">
            {/* Email Card with Copy */}
            <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-900/40 p-4 sm:p-5 backdrop-blur-xl transition hover:border-cyan-400/25">
              <div className="flex items-center gap-3.5 sm:gap-4 overflow-hidden">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Mail size={18} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 block truncate text-xs sm:text-sm font-semibold text-white transition hover:text-cyan-300"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyToClipboard(profile.email, "email")}
                aria-label="Copy email"
                className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
              >
                {copiedEmail ? (
                  <Check size={15} className="text-emerald-400" />
                ) : (
                  <Copy size={15} />
                )}
              </button>
            </div>

            {/* Phone Card with Copy */}
            <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-900/40 p-4 sm:p-5 backdrop-blur-xl transition hover:border-cyan-400/25">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${profile.contact.phone.replace(/\s/g, "")}`}
                    className="mt-0.5 block text-xs sm:text-sm font-semibold text-white transition hover:text-cyan-300"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyToClipboard(profile.contact.phone, "phone")}
                aria-label="Copy phone number"
                className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
              >
                {copiedPhone ? (
                  <Check size={15} className="text-emerald-400" />
                ) : (
                  <Copy size={15} />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 sm:gap-4 rounded-2xl border border-white/[0.08] bg-slate-900/40 p-4 sm:p-5 backdrop-blur-xl">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Current Location
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                  {profile.location}
                </p>
              </div>
            </div>

            {/* Social Network Profiles */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-900/40 p-4 transition hover:border-cyan-400/30 hover:bg-slate-900/70"
              >
                <div className="flex items-center gap-2.5">
                  <FaLinkedinIn className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-white">LinkedIn</span>
                </div>
                <ArrowUpRight size={14} className="text-slate-400" />
              </a>

              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-900/40 p-4 transition hover:border-cyan-400/30 hover:bg-slate-900/70"
              >
                <div className="flex items-center gap-2.5">
                  <FaGithub className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-white">GitHub</span>
                </div>
                <ArrowUpRight size={14} className="text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export default Contact;