"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-sm aspect-[3/4] rounded-[12px] overflow-hidden border border-accent/20 shadow-2xl">
            <Image
              src="/headshot.png"
              alt="Dr. W. Craig Washington, Jr., MD"
              width={400}
              height={533}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h2 className="text-3xl font-bold text-text">
            About <span className="text-accent">Dr. Washington</span>
          </h2>
          <div className="mt-6 space-y-4 text-muted leading-relaxed">
            <p>
              W. Craig Washington, Jr., MD is a board-certified psychiatrist
              practicing at Washtenaw County Community Mental Health (WCCMH) and
              Hope Clinic in Ypsilanti, Michigan. His clinical work centers on
              serving patients across the schizophrenia spectrum, with a
              particular emphasis on long-acting injectable antipsychotics and
              newer pharmacological treatments.
            </p>
            <p>
              Dr. Washington is passionate about psychopharmacology education and
              bridging the gap between emerging research and everyday clinical
              practice. He regularly speaks to clinicians, residents, and
              multidisciplinary teams on topics ranging from novel psychiatric
              agents to evidence-based treatment strategies.
            </p>
            <p>
              As a public speaker and educator, he collaborates with leading
              pharmaceutical organizations to deliver continuing medical
              education that equips practitioners with the knowledge to improve
              patient outcomes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
