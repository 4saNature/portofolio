"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

const socialLinks = [
  { icon: Github, href: "https://github.com/4saNature", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/imran-rahmatullah-266b18386/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:imranrahmaat@gmail.com", label: "Email" },
];

export function HeroSection() {
  const [imageHovered, setImageHovered] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-start pb-20 pt-28 text-center sm:pt-32 lg:pt-36"
    >


      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Profile Image with Animated Border */}
        <div
          className="group relative"
          onMouseEnter={() => setImageHovered(true)}
          onMouseLeave={() => setImageHovered(false)}
        >
          {/* Animated gradient ring */}
          <div
            className={`absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-accent to-chart-5 transition-all duration-700 ${
              imageHovered ? "opacity-100 blur-md animate-gradient" : "opacity-50 blur-sm"
            }`}
          />
          {/* Secondary glow */}
          <div
            className={`absolute -inset-3 rounded-full bg-gradient-to-r from-accent via-chart-5 to-primary transition-all duration-500 ${
              imageHovered ? "opacity-60 blur-xl" : "opacity-0"
            }`}
          />
          <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-background transition-transform duration-500 group-hover:scale-105 sm:h-40 sm:w-40 lg:h-48 lg:w-48 xl:h-52 xl:w-52">
            <img
              src="/imran%20muhammad.jpeg"
              alt="Portrait of Imran Muhammad Rahmatullah"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Name and Title */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
            Imran Muhammad Rahmatullah
          </h1>
          <h2 className="bg-gradient-to-r from-primary via-accent to-chart-5 bg-clip-text text-xl font-semibold text-transparent lg:text-2xl">
            Computer Science Student & Developer
          </h2>
        </div>

        {/* Bio */}
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
          I build small, practical projects while studying Computer Science at Bina
          Nusantara University. I&apos;m interested in web development, software
          engineering, and learning how good products are built from the inside.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="group relative flex h-12 w-12 items-center justify-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Hover background */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110" />
              {/* Border */}
              <div className="absolute inset-0 rounded-xl border border-border transition-all duration-300 group-hover:border-primary/50" />
              {/* Icon */}
              <link.icon className="relative h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:scale-110 group-hover:text-primary" />
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#experience"
            className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30"
          >
            <span className="relative z-10">View Work</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-accent to-primary transition-transform duration-500 group-hover:translate-x-0" />
          </a>
        </div>
      </div>


    </section>
  );
}
