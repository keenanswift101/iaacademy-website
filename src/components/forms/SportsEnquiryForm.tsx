"use client";

import { useState } from "react";

const grades = ["R", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

// Only sports the school already features on the site; "Other" covers everything else.
const sports = [
  { value: "swimming", label: "Swimming" },
  { value: "squash", label: "Squash" },
  { value: "rhythmic-gymnastics", label: "Rhythmic Gymnastics" },
  { value: "football", label: "Football" },
  { value: "other", label: "Other / General" },
];

const enquiryTypes = [
  { value: "joining", label: "Joining a sport or team" },
  { value: "training", label: "Training and practice times" },
  { value: "fixtures", label: "Fixtures, galas and competitions" },
  { value: "result", label: "Sharing a result or achievement" },
  { value: "spotlight-nomination", label: "Nominating a learner for Student Spotlight" },
  { value: "other", label: "Something else" },
];

const inputStyle = {
  borderColor: "rgba(94,0,129,0.20)",
  color: "var(--color-on-surface)",
} as const;

const labelStyle = { color: "var(--color-on-surface)" } as const;

const cardStyle = {
  background: "linear-gradient(135deg, rgba(94,0,129,0.10) 0%, rgba(240,192,64,0.07) 100%)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(94,0,129,0.20)",
  boxShadow: "0 8px 32px rgba(94,0,129,0.10), inset 0 1px 0 rgba(255,255,255,0.55)",
} as const;

const inputClass = "w-full rounded-xl px-4 py-3 text-sm border outline-none focus:ring-2";

function validate(data: FormData): string | null {
  const field = (key: string) => String(data.get(key) ?? "").trim();
  if (!field("name")) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field("email"))) return "Please enter a valid email address.";
  if (!field("sport")) return "Please select a sport.";
  if (!field("enquiry_type")) return "Please tell us what your enquiry is about.";
  if (!field("message")) return "Please enter your message.";
  return null;
}

export default function SportsEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const problem = validate(data);
    if (problem) {
      setError(problem);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const encoded = new URLSearchParams();
      data.forEach((value, key) => encoded.append(key, value.toString()));
      const res = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
      if (!res.ok) throw new Error(`Form submission failed with status ${res.status}`);
      setSubmitted(true);
    } catch {
      setError(
        "Sorry, your enquiry could not be sent. Please try again, or email sports@ia-academy.org directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl p-10 flex flex-col items-center text-center gap-6" style={cardStyle}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "var(--color-primary)" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "var(--color-primary)" }}>Enquiry Sent!</h3>
          <p className="text-sm" style={{ color: "var(--color-on-surface)" }}>
            Thank you. Our sports team will get back to you as soon as possible.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-8" style={cardStyle}>
      <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--color-primary)" }}>
        Sports Enquiry
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--color-on-surface)" }}>
        Questions about sport at IA Academy? Send them straight to our sports team.
      </p>
      <form className="space-y-4" name="sports-enquiry" onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="form-name" value="sports-enquiry" />
        {/* Honeypot: hidden from people, filled in by bots; Netlify discards submissions that use it. */}
        <p className="hidden" aria-hidden="true">
          <label>
            Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <fieldset>
          <legend className="text-sm font-semibold mb-3" style={{ color: "var(--color-primary)" }}>
            Your Details
          </legend>
          <div className="space-y-3">
            <div>
              <label htmlFor="sports-name" className="block text-sm font-semibold mb-1" style={labelStyle}>
                Your Name <span aria-hidden="true">*</span>
              </label>
              <input id="sports-name" name="name" type="text" required autoComplete="name"
                className={inputClass} style={inputStyle} placeholder="Parent, guardian, learner or coach" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sports-email" className="block text-sm font-semibold mb-1" style={labelStyle}>
                  Email <span aria-hidden="true">*</span>
                </label>
                <input id="sports-email" name="email" type="email" required autoComplete="email"
                  className={inputClass} style={inputStyle} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="sports-phone" className="block text-sm font-semibold mb-1" style={labelStyle}>
                  Phone
                </label>
                <input id="sports-phone" name="phone" type="tel" autoComplete="tel"
                  className={inputClass} style={inputStyle} placeholder="+264 XX XXX XXXX" />
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold mb-3" style={{ color: "var(--color-primary)" }}>
            Learner Details <span className="font-normal text-xs" style={{ color: "rgba(26,28,30,0.55)" }}>(if applicable)</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sports-learner" className="block text-sm font-semibold mb-1" style={labelStyle}>
                Learner&apos;s Name
              </label>
              <input id="sports-learner" name="learner_name" type="text"
                className={inputClass} style={inputStyle} placeholder="Learner's full name" />
            </div>
            <div>
              <label htmlFor="sports-grade" className="block text-sm font-semibold mb-1" style={labelStyle}>
                Grade
              </label>
              <select id="sports-grade" name="grade" className={inputClass} style={inputStyle}>
                <option value="">Select grade…</option>
                {grades.map((g) => (
                  <option key={g} value={g}>Grade {g}</option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sports-sport" className="block text-sm font-semibold mb-1" style={labelStyle}>
              Sport <span aria-hidden="true">*</span>
            </label>
            <select id="sports-sport" name="sport" required className={inputClass} style={inputStyle}>
              <option value="">Select sport…</option>
              {sports.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sports-type" className="block text-sm font-semibold mb-1" style={labelStyle}>
              Enquiry About <span aria-hidden="true">*</span>
            </label>
            <select id="sports-type" name="enquiry_type" required className={inputClass} style={inputStyle}>
              <option value="">Select…</option>
              {enquiryTypes.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sports-message" className="block text-sm font-semibold mb-1" style={labelStyle}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea id="sports-message" name="message" required rows={5}
            className={`${inputClass} resize-y`} style={inputStyle}
            placeholder="e.g. My child would like to start swimming. What are the training times and how do they join?" />
        </div>

        {error && (
          <p role="alert" className="text-sm rounded-xl px-4 py-3"
            style={{ background: "rgba(179,38,30,0.08)", color: "#b3261e" }}>
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting}
          className="w-full py-3 rounded-full font-semibold text-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60"
          style={{ background: "var(--color-primary)", color: "#ffffff" }}>
          {submitting ? "Sending…" : "Send Sports Enquiry"}
        </button>
        <p className="text-xs text-center" style={{ color: "rgba(26,28,30,0.55)" }}>
          Your enquiry goes directly to sports@ia-academy.org.
        </p>
      </form>
    </div>
  );
}
