"use client";

import { BookOpen, Code, ExternalLink, Github, GraduationCap } from "lucide-react";
import { useState } from "react";

const education = [
  {
    period: "2023 - Present",
    title: "Computer Science",
    institution: "Bina Nusantara University",
    description:
      "Studying core computer science topics while building personal projects to practice software development outside the classroom.",
    skills: ["Data Structures", "Algorithms", "Web Development", "Databases"],
  },
  {
    period: "2026 - Present",
    title: "Natural Sciences Faculty",
    institution: "University of Southern Denmark",
    description:
      "Continuing computer science studies abroad with an interest in broader technical and research-oriented coursework.",
    skills: ["Python", "Machine Learning", "Concurrency", "Software Design"],
  },
];

const projectAreas = [
  {
    title: "Web Applications",
    description:
      "Projects focused on interfaces, routing, responsive layouts, and turning ideas into usable web experiences.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Programming Coursework",
    description:
      "Assignments and experiments that help strengthen fundamentals like logic, data structures, and problem solving.",
    skills: ["Python", "JavaScript", "Algorithms", "Git"],
  },
  {
    title: "AI & ML Experiments",
    description:
      "Small explorations around machine learning concepts, data, and practical ways to apply intelligent systems.",
    skills: ["Python", "ML basics", "Data", "Research"],
  },
];

export function ExperienceSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
        <Code className="h-4 w-4" />
        Work
      </h3>
      <h2 className="mb-8 text-3xl font-bold text-foreground">
        Projects, studies, and{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          ongoing practice
        </span>
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {projectAreas.map((project) => (
          <a
            key={project.title}
            href="https://github.com/4saNature"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Github className="h-5 w-5 text-primary" />
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">{project.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-14">
        <h3 className="mb-8 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <GraduationCap className="h-4 w-4" />
          Education
        </h3>

        <div className="relative space-y-8">
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-0.5 bg-gradient-to-b from-primary via-accent to-chart-5 opacity-20 sm:block" />

          {education.map((item, index) => (
            <div
              key={`${item.title}-${item.institution}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative grid gap-4 sm:grid-cols-8 sm:gap-8 md:gap-4"
            >
              <div className="absolute left-0 top-2 hidden sm:block">
                <div
                  className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                    hoveredIndex === index
                      ? "scale-125 border-primary bg-primary"
                      : "border-border bg-card"
                  }`}
                />
              </div>

              <div
                className={`absolute -inset-x-4 -inset-y-4 z-0 rounded-2xl transition-all duration-500 sm:-inset-x-6 ${
                  hoveredIndex === index
                    ? "bg-gradient-to-r from-primary/5 via-card/80 to-accent/5 shadow-lg shadow-primary/5"
                    : "bg-transparent"
                }`}
              />

              <header className="z-10 mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:col-span-2 sm:pl-8">
                {item.period}
              </header>

              <div className="z-10 sm:col-span-6">
                <h4 className="flex items-start gap-2 font-semibold text-foreground">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {item.title}{" "}
                    <span className="text-muted-foreground">at</span>{" "}
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {item.institution}
                    </span>
                  </span>
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <a
          href="https://github.com/4saNature"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
        >
          <Github className="h-4 w-4 text-muted-foreground transition-all group-hover:text-primary" />
          <span className="bg-gradient-to-r from-foreground to-foreground bg-clip-text transition-all duration-300 group-hover:from-primary group-hover:to-accent group-hover:text-transparent">
            See More on GitHub
          </span>
          <ExternalLink className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </a>

        <a
          href="/resume.pdf"
          className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
        >
          <span className="bg-gradient-to-r from-foreground to-foreground bg-clip-text transition-all duration-300 group-hover:from-primary group-hover:to-accent group-hover:text-transparent">
            View Resume
          </span>
          <ExternalLink className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </a>
      </div>
    </section>
  );
}
