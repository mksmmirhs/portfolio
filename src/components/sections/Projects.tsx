"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/data/resume";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
} as const;

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: 0.15 * index }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        background: "var(--bg-card)",
        border: `1px solid ${hovered ? project.color + "60" : "var(--border-subtle)"}`,
        backdropFilter: "blur(20px)",
        transition: "all 0.4s ease",
        boxShadow: hovered ? `0 0 40px ${project.color}30` : "none",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      {/* Top gradient accent */}
      <div
        style={{
          height: "4px",
          background: `linear-gradient(90deg, ${project.color}, transparent)`,
          width: hovered ? "100%" : "40%",
          transition: "width 0.4s ease",
        }}
      />

      <div style={{ padding: "2rem" }}>
        {/* Icon/number */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1.25rem",
          }}
        >
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.75rem",
              color: project.color,
              letterSpacing: "0.1em",
            }}
          >
            {String(index + 1).padStart(2, "0")}.
          </span>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "50%",
                border: "1px solid var(--border-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.85rem",
                textDecoration: "none",
                transition: "all 0.2s",
                background: hovered ? `${project.color}20` : "transparent",
                borderColor: hovered ? `${project.color}60` : "var(--border-subtle)",
              }}
            >
              ⚡
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live`}
                style={{
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "50%",
                  border: "1px solid var(--border-subtle)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.85rem",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
              >
                🔗
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: 700,
            fontSize: "1.2rem",
            color: "var(--text-primary)",
            marginBottom: "0.75rem",
            lineHeight: 1.2,
          }}
        >
          {project.title}
        </h3>

        {/* Highlight badge */}
        <span
          style={{
            display: "inline-block",
            fontSize: "0.72rem",
            padding: "0.2rem 0.65rem",
            borderRadius: "9999px",
            background: `${project.color}15`,
            border: `1px solid ${project.color}40`,
            color: project.color,
            fontFamily: "JetBrains Mono, monospace",
            marginBottom: "1rem",
          }}
        >
          {project.highlight}
        </span>

        {/* Description */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            lineHeight: 1.8,
            marginBottom: "1.5rem",
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {project.tech.map((tech) => (
            <span
              key={tech}
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.72rem",
                padding: "0.2rem 0.6rem",
                borderRadius: "4px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(0, 212, 255, 0.03) 50%, transparent 100%)",
        position: "relative",
      }}
      aria-label="Projects section"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ textAlign: "center", marginBottom: "1rem" }}
        >
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.8rem",
              color: "var(--accent-cyan)",
              letterSpacing: "0.15em",
            }}
          >
            04. Selected Projects
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-heading"
          style={{ textAlign: "center", marginBottom: "1rem" }}
        >
          Things I've{" "}
          <span className="gradient-text">Built</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-subheading"
          style={{ textAlign: "center", margin: "0 auto 3.5rem" }}
        >
          A selection of projects spanning real-time platforms, EdTech, and
          distributed systems research.
        </motion.p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1.75rem",
          }}
          className="projects-grid"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
