"use client";

import { useState } from "react";
import { contactData } from "@/data/contactData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: contactData.topicOptions[0],
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard permissions are restricted
      window.location.href = `mailto:${contactData.email}`;
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) {
      newErrors.name = "Please enter your name.";
    }
    if (!formState.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formState.message.trim()) {
      newErrors.message = "Please enter a message.";
    } else if (formState.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters long.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate submission state safely in client mode
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
    }, 1200);
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          05 / Contact
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Let&apos;s build <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">something intelligent</span>.
        </h2>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {contactData.subheadline}
        </p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        
        {/* Left Column: Direct Contact & Social Cards */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-2xl font-bold text-white">
            Direct Channels
          </h3>

          {/* Email Copy Card */}
          <div className="group rounded-3xl border border-cyan-400/30 bg-cyan-950/20 p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                Primary Contact
              </span>
              <span className="rounded-full bg-cyan-400/10 px-2.5 py-0.5 text-[10px] text-cyan-300">
                Email
              </span>
            </div>

            <h4 className="mt-3 text-lg font-bold text-white">
              {contactData.email}
            </h4>

            <p className="mt-2 text-xs text-zinc-400">
              Best for project inquiries, career opportunities, and direct research discussions.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 py-2.5 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-400 hover:text-black"
            >
              {copied ? (
                <>
                  <span className="text-emerald-400">✓</span>
                  <span>Email Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <span>📋</span>
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          {/* Profiles Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400">GitHub</span>
                <span className="text-xs text-zinc-500 transition-transform group-hover:translate-x-1">→</span>
              </div>
              <h5 className="mt-3 text-base font-bold text-white">
                github.com/prashanth-dev
              </h5>
              <p className="mt-1 text-[11px] text-zinc-400">
                Repositories & Code
              </p>
            </a>

            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400">LinkedIn</span>
                <span className="text-xs text-zinc-500 transition-transform group-hover:translate-x-1">→</span>
              </div>
              <h5 className="mt-3 text-base font-bold text-white">
                prashanth-engineering
              </h5>
              <p className="mt-1 text-[11px] text-zinc-400">
                Professional Network
              </p>
            </a>
          </div>

          {/* Availability Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-xs text-zinc-400">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Status & Availability</span>
            </div>
            <p className="mt-2 text-zinc-300">
              {contactData.availabilityStatus}
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              {contactData.preferredTimezone}
            </p>
          </div>
        </div>

        {/* Right Column: Contact Form UI */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-white">
            Send a Message
          </h3>
          <p className="mt-2 text-sm text-zinc-400">
            Fill in the details below to initiate a conversation.
          </p>

          {submittedSuccess ? (
            <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xl font-bold">
                ✓
              </div>
              <h4 className="mt-4 text-xl font-bold text-white">
                Inquiry Ready to Send
              </h4>
              <p className="mt-2 text-sm text-zinc-300">
                Thank you, {formState.name}. Your message has been validated and prepared.
              </p>
              <p className="mt-4 text-xs text-zinc-400">
                This static portfolio does not store form submissions on a server. Use the button below to send directly via your email client, or write to{" "}
                <span className="font-mono text-cyan-300">{contactData.email}</span>.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${contactData.email}?subject=${encodeURIComponent(
                    `[${formState.topic}] Message from ${formState.name}`
                  )}&body=${encodeURIComponent(
                    `Name: ${formState.name}\nEmail: ${formState.email}\nTopic: ${formState.topic}\n\n${formState.message}`
                  )}`}
                  className="rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-semibold text-black transition hover:bg-cyan-300"
                >
                  Open in Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedSuccess(false);
                    setFormState({ name: "", email: "", topic: contactData.topicOptions[0], message: "" });
                  }}
                  className="rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              
              {/* Name & Email Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Topic Select */}
              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Topic / Interest
                </label>
                <select
                  id="contact-topic"
                  value={formState.topic}
                  onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                >
                  {contactData.topicOptions.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Describe your project, collaboration idea, or inquiry..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400 focus:bg-white/[0.08]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-cyan-400 py-4 text-center text-sm font-semibold text-black transition-all hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] disabled:opacity-50"
              >
                {isSubmitting ? "Validating & Processing..." : "Send Message"}
              </button>

            </form>
          )}

        </div>
      </div>

    </section>
  );
}