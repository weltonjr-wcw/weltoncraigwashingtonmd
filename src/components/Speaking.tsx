"use client";

import { motion } from "framer-motion";

const topics = [
  {
    title: "Long-Acting Injectable Antipsychotics",
    description:
      "Comprehensive education on LAI formulations, clinical decision-making, and optimizing patient adherence through depot antipsychotic therapy.",
  },
  {
    title: "Novel Psychopharmacology Agents",
    description:
      "Exploring the latest FDA-approved and pipeline psychiatric medications, their mechanisms of action, and practical clinical applications.",
  },
  {
    title: "Treating Schizophrenia Spectrum Disorders",
    description:
      "Evidence-based approaches to diagnosis, treatment planning, and long-term management of schizophrenia and related psychotic disorders.",
  },
  {
    title: "Psychiatric Medication Education for Residents",
    description:
      "Tailored pharmacology lectures designed for psychiatry residents, bridging foundational science with real-world prescribing.",
  },
];

const bureaus = [
  { company: "BMS", product: "Cobenfy" },
  { company: "Otsuka", product: "Abilify Maintena" },
  { company: "Janssen", product: "Invega Sustenna / Trinza" },
  { company: "Alkermes", product: "Aristada" },
  { company: "Vanda", product: "Milsaperidone" },
  { company: "AbbVie", product: "Vraylar" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Speaking() {
  return (
    <section id="speaking" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-text text-center"
        >
          Speaking <span className="text-accent">Topics</span>
        </motion.h2>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-[12px] bg-surface border border-white/5 p-6 hover:border-accent/40 transition-colors"
            >
              <h3 className="text-lg font-semibold text-text">{topic.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {topic.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h3 className="text-center text-sm font-medium uppercase tracking-widest text-muted mb-8">
            Speaker Bureau Affiliations
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {bureaus.map((b) => (
              <div
                key={b.company}
                className="rounded-[12px] bg-surface border border-white/5 px-6 py-4 text-center"
              >
                <p className="text-sm font-semibold text-text">{b.company}</p>
                <p className="text-xs text-muted mt-1">{b.product}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
