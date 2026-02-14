"use client";

import { FiGithub, FiLinkedin, FiMail, FiPhone, FiHeart } from "react-icons/fi";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: FiGithub,
    href: "https://github.com/DebuggingAditya",
    label: "GitHub",
  },
  {
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/aditya-prakash-0353b6278/",
    label: "LinkedIn",
  },
  {
    icon: FiMail,
    href: "mailto:prakashadity001@gmail.com",
    label: "Email",
  },
  {
    icon: FiPhone,
    href: "tel:+918252703303",
    label: "Phone",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#hero"
              className="font-heading text-xl font-bold text-foreground"
            >
              {"<AP />"}
            </a>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Full Stack Developer passionate about building impactful web
              applications.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary hover:text-primary"
              >
                <link.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
            {year} Aditya Prakash. Built with{" "}
            <FiHeart size={14} className="text-primary" /> using Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
