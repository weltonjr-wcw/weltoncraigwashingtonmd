"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", organization: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-text">
            Book a <span className="text-accent">Speaking Engagement</span>
          </h2>
          <p className="mt-4 text-muted">
            Interested in having Dr. Washington speak at your event, conference,
            or CME program? Get in touch.
          </p>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">
                Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">
                Email <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">
              Organization
            </label>
            <input
              type="text"
              name="organization"
              value={form.organization}
              onChange={handleChange}
              placeholder="Hospital, university, conference, etc."
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Tell me about your event, audience, and topic of interest..."
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
            />
          </div>

          {status === "success" && (
            <div className="rounded-[12px] bg-accent/10 border border-accent/30 px-4 py-3 text-accent text-sm">
              ✓ Message sent! I&apos;ll be in touch shortly.
            </div>
          )}
          {status === "error" && (
            <div className="rounded-[12px] bg-red-500/10 border border-red-500/30 px-4 py-3 text-red-400 text-sm">
              Something went wrong. Please email directly at{" "}
              <a href="mailto:contact@weltoncraigwashingtonmd.com" className="underline">
                contact@weltoncraigwashingtonmd.com
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-[12px] bg-accent px-8 py-3.5 text-sm font-semibold text-background hover:bg-accent/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </motion.form>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center text-muted text-sm"
        >
          Or email directly:{" "}
          <a
            href="mailto:contact@weltoncraigwashingtonmd.com"
            className="text-accent hover:underline"
          >
            contact@weltoncraigwashingtonmd.com
          </a>
        </motion.p>
      </div>
    </section>
  );
}
