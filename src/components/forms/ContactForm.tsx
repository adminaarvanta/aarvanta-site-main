"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { serviceOptions, teamSizeOptions, industryOptions } from "@/lib/content";
import { submitLeadForm } from "@/lib/submitForm";
import { Arrow } from "@/components/cinematic/bits";

interface ContactFormProps {
  submitLabel?: string;
  showTeamSize?: boolean;
  formSubject?: string;
}

export default function ContactForm({
  submitLabel = "Schedule a strategy call",
  showTeamSize = true,
  formSubject = "New contact enquiry — aarvanta.co",
}: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (get("_honey")) {
      setStatus("success");
      return;
    }
    const missing = ["name", "company", "email", "industry", "services", "message"].filter((k) => !get(k));
    if (missing.length || !/^\S+@\S+\.\S+$/.test(get("email"))) {
      setStatus("error");
      setErrorMessage(
        missing.length ? "Please fill in the fields marked with a gold star." : "Please enter a valid email address.",
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    const result = await submitLeadForm(
      {
        name: get("name"),
        company: get("company"),
        email: get("email"),
        phone: get("phone"),
        industry: get("industry"),
        services: get("services"),
        teamSize: get("teamSize"),
        message: get("message"),
        _honey: get("_honey"),
      },
      { subject: formSubject },
    );

    if (result.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div key="done" className="cx-done" role="status" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <b>✓</b>
          <p>Thank you for reaching out. Our team will contact you within one working day.</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit} noValidate initial={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
          <input className="cx-hp" tabIndex={-1} autoComplete="off" name="_honey" aria-hidden="true" />
          <div className="cx-fields">
            <div>
              <label htmlFor="cf-name">
                Name <em>*</em>
              </label>
              <input id="cf-name" name="name" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="cf-company">
                Company <em>*</em>
              </label>
              <input id="cf-company" name="company" autoComplete="organization" required />
            </div>
            <div>
              <label htmlFor="cf-email">
                Email <em>*</em>
              </label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div>
              <label htmlFor="cf-phone">Phone</label>
              <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div>
              <label htmlFor="cf-industry">
                Industry <em>*</em>
              </label>
              <select id="cf-industry" name="industry" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                {industryOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cf-services">
                Interested in <em>*</em>
              </label>
              <select id="cf-services" name="services" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                {serviceOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            {showTeamSize ? (
              <div>
                <label htmlFor="cf-team">Team size</label>
                <select id="cf-team" name="teamSize" defaultValue="">
                  <option value="">Choose one</option>
                  {teamSizeOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="full">
              <label htmlFor="cf-message">
                Message <em>*</em>
              </label>
              <textarea id="cf-message" name="message" required placeholder="Tell us what you'd like to set up or replace." />
            </div>
            {status === "error" && errorMessage ? (
              <div className="full cx-alert err" role="alert">
                {errorMessage}
              </div>
            ) : null}
            <div className="full">
              <button type="submit" className="pill pill-pri pill-block" disabled={status === "loading"}>
                {status === "loading" ? "Sending…" : submitLabel}
                <span className="pill-ico">
                  <Arrow />
                </span>
              </button>
              <p className="fine">We respect your privacy. Your details are never shared.</p>
            </div>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
