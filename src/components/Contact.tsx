"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-2xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-text text-center"
        >
          Get in <span className="text-accent">Touch</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-center text-muted"
        >
          Interested in booking a speaking engagement or collaboration? Send a
          message below or email directly at{" "}
          <a
            href="mailto:contact@wcraigwashington.com"
            className="text-accent hover:text-accent/80 transition-colors"
          >
            contact@wcraigwashington.com
          </a>
        </motion.p>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 space-y-5"
          action="https://formspree.io/f/placeholder"
          method="POST"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-muted mb-1.5">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-muted mb-1.5">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="organization" className="block text-sm font-medium text-muted mb-1.5">
              Organization
            </label>
            <input
              type="text"
              id="organization"
              name="organization"
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="Company or institution"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-muted mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-[12px] bg-surface border border-white/10 px-4 py-3 text-sm text-text placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
              placeholder="Tell me about your event or inquiry..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-[12px] bg-accent px-6 py-3.5 text-sm font-semibold text-background hover:bg-accent/90 transition-colors"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
