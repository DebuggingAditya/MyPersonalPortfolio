"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { SectionHeading } from "./section-heading";

const projects = [
  {
    title: "Quiz Web Application",
    description:
      "A Quiz Application using React.js featuring multiple programming languages and difficulty levels. Implemented dynamic question rendering and state management for an interactive user experience.",
    techStack: ["React.js", "JavaScript", "CSS"],
    liveUrl: "https://quiz-web-aplication-bkg7.vercel.app/",
    githubUrl: "https://github.com/DebuggingAditya",
  },
  {
  title: "WeatherForecast",
  description:
    "A responsive Weather Web Application built with Vite + React, providing real-time weather updates through a free public API. Styled using Tailwind CSS, the application features a clean, modern, and fully responsive user interface.",
  techStack: ["Vite", "React", "Tailwind CSS", "Weather API"],
  liveUrl: "https://weather-forecast-virid-phi.vercel.app/",
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "Random-Number-Challenge",
  description:
    "A simple interactive number guessing game built with HTML, CSS, and JavaScript. Users have 5 attempts to guess a random number between 1 and 100, with instant feedback for each guess and a dynamic 'New Game' option to restart the game.",
  techStack: ["HTML", "CSS", "JavaScript"],
  liveUrl: "https://random-number-challenge.vercel.app/",
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "CRUD_SimpleTask",
  description:
    "A Full Stack Web Application built using the MERN Stack — React.js, Node.js, Express.js, and MongoDB. The application allows users to perform Create, Read, Update, and Delete operations on tasks.",
  techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
    title: "URL Auditor",
    description:
      "echnical SEO & Web Health Auditor is a full-stack web application designed to perform real-time performance and SEO audits for any website. By analyzing user-submitted URLs, the application inspects critical metrics—including HTTP status codes, server response latency, meta tags, H1 heading structures, body word counts, and missing image alt attributes—delivering an actionable visual health report.",
    techStack: ["Node.js", "SEO", "Javascript", "React.js", "Express.js", "Jest", "Axios",],
    githubUrl: "https://github.com/DebuggingAditya",
  },
{
  title: "NextJS Landing Page",
  description:
    "DevLanding is a modern, clean, and fully responsive landing page web application built with Next.js (App Router) and Tailwind CSS. It showcases a high-converting landing page layout featuring a hero section, feature highlights, mobile-responsive drawer navigation, and dynamic client-side REST API integration that fetches and renders live post cards asynchronously.",
  techStack: ["Next.js", "React.js", "JavaScript", "Node.js", "Tailwind CSS", "REST API"],
  liveUrl: "https://nextjs-landing-page-steel.vercel.app/",
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "AI Task Platform",
  description:
    "AI Task Processing Platform is a scalable, distributed full-stack web application designed to process long-running tasks asynchronously without blocking the main web server. The platform features secure user authentication (JWT), an interactive frontend dashboard for task creation and real-time status tracking, and a background microservice architecture powered by Redis and a Python worker to execute heavy jobs efficiently.",
  techStack: ["React.js", "Tailwind CSS", "Axios", "Node.js", "Express.js", "MongoDB", "Redis", "Python"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "Full Stack Product Dashboard",
  description:
    "Full-Stack Product Dashboard is a responsive web application designed for seamlessly managing products in a database. It features a complete CRUD (Create, Read, Update, Delete) architecture, allowing users to view product listings, fetch detailed information for specific items, add new products via dynamic forms, and modify or delete existing entries. The application connects a modern dynamic frontend with a robust RESTful API backend for fast, real-time data flow.",
  techStack: ["React.js", "Tailwind CSS", "Axios", "Node.js", "Express.js", "MongoDB", "React Router DOM", "REST API"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
  {
    title: "Tic-Tac-Toe Game",
    description:
      "A classic Tic-Tac-Toe game built with vanilla web technologies. Implemented game logic to handle player turns, win conditions, and draw scenarios with a clean user interface.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/DebuggingAditya",
  },
  {
    title: "To-Do List Web App",
    description:
      "A task management web application where users can write down daily tasks and mark them as complete. Once a task is completed, the user can delete it from the list.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/DebuggingAditya",
  },
  {
  title: "FormValidationUsingJS",
  description:
    "Client-side form validation using JavaScript including email validation, strong password check, confirm password matching, and terms & conditions agreement verification.",
  techStack: ["HTML", "CSS", "JavaScript"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "DigitialClock",
  description:
    "A digital clock web application where the time updates automatically in real-time. The AM/PM format is handled using the JavaScript Date() method.",
  techStack: ["HTML", "CSS", "JavaScript"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "Background-Color-Change",
  description:
    "A simple background color switcher project using DOM manipulation in JavaScript that allows users to change the webpage background color dynamically.",
  techStack: ["HTML", "CSS", "JavaScript"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "ReactSampleApp",
  description:
    "A responsive React website with a Bootstrap layout and Font Awesome icons. The website includes pages like Home, About, Services, and Contact, along with a fixed footer containing clickable social media links. The app uses React Router for navigation and has a mobile-friendly design.",
  techStack: ["React", "Bootstrap", "React Router", "Font Awesome"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
{
  title: "Static Website Using Bootstrap",
  description:
    "A static website project built using Bootstrap for layout and responsive design practice.",
  techStack: ["HTML", "CSS", "Bootstrap"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya/",
},
{
  title: "StaticWebApp",
  description:
    "A simple static website built using HTML and CSS for layout structuring and styling practice.",
  techStack: ["HTML", "CSS"],
  liveUrl: null,
  githubUrl: "https://github.com/DebuggingAditya",
},
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Projects"
          subtitle="Some things I have built"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group flex flex-col rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              {/* Card header accent */}
              <div className="h-1.5 rounded-t-xl bg-primary/20 transition-colors group-hover:bg-primary/50" />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <FiExternalLink size={13} />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    <FiGithub size={13} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
