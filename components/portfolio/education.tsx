"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiCalendar, FiAward } from "react-icons/fi";
import { SectionHeading } from "./section-heading";

const educationData = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "Parul University, Vadodara, Gujarat",
    period: "August 2024 - May 2026",
    cgpa: "7.86",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "St. Xavier's College Of Management & Technology, Patna, Bihar",
    period: "April 2020 - May 2023",
    cgpa: "8.05",
  },
];

export function Education() {
  return (
    <section id="education" className="bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Education"
          subtitle="My academic background"
        />

        <div className="mx-auto max-w-3xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px" />

            {educationData.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true, margin: "-50px" }}
                className={`relative mb-10 flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg">
                    <div className="mb-2 inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                      <FiBookOpen size={20} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.institution}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <FiCalendar size={12} className="text-primary" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiAward size={12} className="text-primary" />
                        CGPA: {item.cgpa}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
