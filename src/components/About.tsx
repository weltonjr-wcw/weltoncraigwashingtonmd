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
              alt="Dr. Welton Craig Washington, Jr., MD"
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
              Dr. Washington is a clinical adjunct professor in the department of
              psychiatry at the University of Michigan in Ann Arbor and is an
              attending psychiatrist at Washtenaw County Community Mental Health.
              He is an American Psychiatric Association member.
            </p>
            <p>
              He has been awarded the Nancy C.A. Roeske, M.D. award for
              Excellence in Medical Student Education, the Alpha Omega Alpha
              award for Volunteer Clinical Faculty of the Year, and the Irma
              Bland, MD Certificate of Excellence in Teaching Residents.
            </p>
            <p>
              He has served on the executive board of the Black Psychiatrists of
              America and currently serves on the executive board of Physicians
              for the Prevention of Gun Violence.
            </p>
            <p>
              He completed his undergraduate training at Morehouse College and
              both his medical training and psychiatry residency at the
              University of Michigan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
