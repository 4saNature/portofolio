"use client";

import { Github, Heart, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/4saNature", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/imran-rahmatullah-266b18386/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:imranrahmaat@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="group flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/10"
            >
              <link.icon className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:scale-110 group-hover:text-primary" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Built with{" "}
            <Heart className="h-4 w-4 text-primary transition-transform duration-300 hover:scale-125" />{" "}
            by{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text font-medium text-transparent">
              Imran
            </span>
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
