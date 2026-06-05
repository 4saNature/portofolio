"use client";

import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [emailHovered, setEmailHovered] = useState(false);
  const [locationHovered, setLocationHovered] = useState(false);

  return (
    <section id="contact" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
        <MessageCircle className="h-4 w-4" />
        Contact
      </h3>

      <div className="space-y-8">
        <div className="max-w-lg">
          <h2 className="text-3xl font-bold text-foreground">
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-chart-5 bg-clip-text text-transparent">
              connect
            </span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            I&apos;m always happy to talk about projects, coursework, or potential
            collaborations. The easiest way to reach me is by email or LinkedIn.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href="mailto:imranrahmaat@gmail.com"
            onMouseEnter={() => setEmailHovered(true)}
            onMouseLeave={() => setEmailHovered(false)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 transition-opacity duration-500 ${
                emailHovered ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 transition-all duration-300 group-hover:scale-110 group-hover:from-primary/30 group-hover:to-accent/30">
                <Mail
                  className={`h-6 w-6 transition-all duration-300 ${
                    emailHovered ? "scale-110 text-primary" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Email
                </p>
                <p className="mt-1 break-all font-semibold text-foreground transition-colors group-hover:text-primary">
                  imranrahmaat@gmail.com
                </p>
              </div>
              <div className="ml-auto hidden sm:block">
                <Send
                  className={`h-5 w-5 transition-all duration-300 ${
                    emailHovered
                      ? "translate-x-1 -translate-y-1 text-primary"
                      : "text-muted-foreground"
                  }`}
                />
              </div>
            </div>
          </a>

          <div
            onMouseEnter={() => setLocationHovered(true)}
            onMouseLeave={() => setLocationHovered(false)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-r from-accent/10 via-chart-5/5 to-accent/10 transition-opacity duration-500 ${
                locationHovered ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-chart-5/20 transition-all duration-300 group-hover:scale-110 group-hover:from-accent/30 group-hover:to-chart-5/30">
                <MapPin
                  className={`h-6 w-6 transition-all duration-300 ${
                    locationHovered ? "scale-110 text-accent" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Location
                </p>
                <p className="mt-1 font-semibold text-foreground transition-colors group-hover:text-accent">
                  Jakarta, Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>

        <a
          href="mailto:imranrahmaat@gmail.com"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group relative mt-4 inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-primary via-accent to-chart-5 p-0.5 font-semibold shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30"
        >
          <span className="flex items-center gap-3 rounded-[10px] bg-card px-8 py-3 transition-all duration-300 group-hover:bg-transparent">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent transition-all duration-300 group-hover:from-foreground group-hover:to-foreground group-hover:text-primary-foreground">
              Say Hello
            </span>
            <Send
              className={`h-4 w-4 text-primary transition-all duration-300 group-hover:text-primary-foreground ${
                isHovered ? "translate-x-1 -translate-y-1" : ""
              }`}
            />
          </span>
        </a>
      </div>
    </section>
  );
}
