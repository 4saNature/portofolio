"use client";

import {
  BookOpen,
  Brain,
  Code,
  Database,
  GitBranch,
  Heart,
  Layout,
  Sparkles,
  Terminal,
} from "lucide-react";

const interests = [
  {
    name: "Web Development",
    icon: Layout,
    description: "Building responsive interfaces and learning modern frontend workflows.",
  },
  {
    name: "Software Engineering",
    icon: Code,
    description: "Turning coursework concepts into readable, working applications.",
  },
  {
    name: "AI & Machine Learning",
    icon: Brain,
    description: "Exploring models, data, and practical uses for intelligent systems.",
  },
  {
    name: "Writing & Reading",
    icon: BookOpen,
    description: "Keeping notes, learning deeply, and explaining ideas clearly.",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "SQL basics",
  "Machine learning basics",
];

const strengths = [
  { icon: Terminal, label: "Hands-on", description: "I learn best by building and iterating." },
  { icon: GitBranch, label: "Curious", description: "I like understanding how systems fit together." },
  { icon: Database, label: "Organized", description: "I care about structure, clarity, and maintainable code." },
  { icon: Sparkles, label: "Creative", description: "I enjoy shaping ideas into polished experiences." },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
        About Me
      </h3>
      <h2 className="mb-8 text-3xl font-bold text-foreground">
        A student developer with a steady focus on{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          building and learning
        </span>
      </h2>

      <div className="space-y-6 text-muted-foreground">
        <p className="leading-relaxed">
          I&apos;m Imran, a Computer Science student at Bina Nusantara University.
          My work is mostly shaped by coursework, personal projects, and the habit
          of trying things until they become clearer.
        </p>

        <p className="leading-relaxed">
          I&apos;m especially drawn to{" "}
          <span className="font-medium text-primary">frontend development</span>,{" "}
          <span className="font-medium text-primary">software engineering</span>,
          and the practical side of{" "}
          <span className="font-medium text-primary">AI and machine learning</span>.
          This portfolio is a place to collect what I&apos;ve been working on and
          show how I think through problems as I keep improving.
        </p>
      </div>

      <div className="mt-12">
        <h4 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
          <Heart className="h-5 w-5 text-primary" />
          Interests
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {interests.map((interest) => (
            <div
              key={interest.name}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 transition-transform duration-500 group-hover:scale-105">
                  <interest.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-semibold text-foreground">{interest.name}</h5>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {interest.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h4 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
          <Code className="h-5 w-5 text-accent" />
          Tools & Technologies
        </h4>
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <h4 className="mb-6 flex items-center gap-2 text-lg font-semibold text-foreground">
          <Sparkles className="h-5 w-5 text-chart-5" />
          How I Work
        </h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength) => (
            <div
              key={strength.label}
              className="group relative flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 transition-transform duration-500 group-hover:scale-105">
                <strength.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-foreground">
                  {strength.label}
                </span>
                <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
                  {strength.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
