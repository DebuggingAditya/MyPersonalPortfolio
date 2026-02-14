"use client";

import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { SectionHeading } from "./section-heading";

const certifications = [
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Deloitte / Forage",
  },
  {
    title: "Mastercard Cybersecurity Virtual Experience Program",
    issuer: "Mastercard / Forage",
  },
  {
    title: "AWS APAC Solutions Architecture Virtual Experience",
    issuer: "Amazon Web Services / Forage",
  },
  {
    title: "Datacom Software Development Job Simulation",
    issuer: "Datacom / Forage",
  },
  {
    title: "Data Science Using Python",
    issuer: "Swayam Online Course Certification",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and courses"
        />

        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="mt-0.5 flex-shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary/20">
                  <FiAward size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
