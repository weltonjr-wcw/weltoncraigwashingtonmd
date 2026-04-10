"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "LAI Atlas",
    description:
      "An iOS application designed to educate psychiatry residents on long-acting injectable antipsychotics. Covers formulations, dosing strategies, injection techniques, and clinical pearls for everyday practice.",
    link: "https://lai-reference.vercel.app",
    linkLabel: "lai-reference.vercel.app",
  },
  {
    title: "LucidRx",
    description:
      "A consumer-facing psychiatric medication education platform that makes complex pharmacology accessible. Helping patients and caregivers understand their treatments with clear, evidence-based information.",
    link: "https://lucidrx.app",
    linkLabel: "lucidrx.app",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-text text-center"
        >
          Projects
        </motion.h2>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-[12px] bg-surface border border-white/5 p-8 hover:border-accent/40 transition-colors flex flex-col"
            >
              <h3 className="text-xl font-bold text-accent">{project.title}</h3>
              <p className="mt-4 text-sm text-muted leading-relaxed flex-1">
                {project.description}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                {project.linkLabel}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
