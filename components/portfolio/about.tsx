"use client";

import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiLayers, FiGlobe } from "react-icons/fi";
import { SectionHeading } from "./section-heading";

const highlights = [
  {
    icon: FiCode,
    title: "Clean Code",
    description: "Writing maintainable, well-structured code following best practices and design patterns.",
  },
  {
    icon: FiLayers,
    title: "Full Stack",
    description: "Building end-to-end web applications from responsive frontends to robust backends.",
  },
  {
    icon: FiDatabase,
    title: "Database Design",
    description: "Designing efficient database schemas with MongoDB and SQL for scalable applications.",
  },
  {
    icon: FiGlobe,
    title: "Modern Frameworks",
    description: "Leveraging React.js, Bootstrap, and modern tools to create dynamic user experiences.",
  },
];

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="About Me"
          subtitle="A bit about who I am and what I do"
        />

        <div className="grid gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <p className="leading-relaxed text-muted-foreground">
              {"I'm "}
              <span className="font-semibold text-foreground">Aditya Prakash</span>, an MCA
              student at Parul University, Vadodara, specializing in full-stack
              web development. I have a strong foundation in programming,
              database management, and modern frameworks.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I am passionate about clean coding, Agile practices, and
              leveraging technology to deliver impactful solutions. I love
              building interactive web applications that solve real-world
              problems and provide great user experiences.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              When {"I'm"} not coding, you can find me exploring new technologies,
              contributing to open-source projects, and continuously learning to
              stay up-to-date with the latest industry trends.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
                  <item.icon size={22} />
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
