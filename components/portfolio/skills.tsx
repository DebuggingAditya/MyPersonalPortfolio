"use client";

import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiServer,
  FiTool,
} from "react-icons/fi";
import { SectionHeading } from "./section-heading";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: FiCode,
    skills: ["HTML", "CSS", "JavaScript", "Java"],
  },
  {
    title: "Frameworks & Libraries",
    icon: FiServer,
    skills: ["React.js", "Bootstrap"],
  },
  {
    title: "Databases",
    icon: FiDatabase,
    skills: ["MongoDB", "SQL"],
  },
  {
    title: "Tools & Others",
    icon: FiTool,
    skills: ["Git & GitHub", "REST APIs", "Postman", "VS Code"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                <category.icon size={24} />
              </div>
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: catIndex * 0.1 + skillIndex * 0.05,
                    }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
