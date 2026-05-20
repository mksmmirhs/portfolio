"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data/resume";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
} as const;

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="section-padding"
      style={{ maxWidth: "1200px", margin: "0 auto" }}
      aria-label="Work experience section"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ marginBottom: "1rem" }}
      >
        <span
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.8rem",
            color: "var(--accent-cyan)",
            letterSpacing: "0.15em",
          }}
        >
          03. Work Experience
        </span>
      </motion.div>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="section-heading"
        style={{ marginBottom: "1rem" }}
      >
        Professional{" "}
        <span className="gradient-text">Journey</span>
      </motion.h2>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="section-subheading"
        style={{ marginBottom: "3.5rem" }}
      >
        Building enterprise-grade applications and shipping real-world products
        that make an impact.
      </motion.p>

      {/* Timeline */}
      <div style={{ position: "relative" }}>
        {/* Timeline line */}
        <div
          style={{
            position: "absolute",
            left: "1.5rem",
            top: 0,
            bottom: 0,
            width: "2px",
            background:
              "linear-gradient(180deg, var(--accent-violet), var(--accent-cyan), transparent)",
          }}
          className="timeline-line"
        />

        <div style={{ paddingLeft: "4rem" }} className="timeline-container">
          {experience.map((job, i) => (
            <motion.article
              key={job.id}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.15 * i }}
              style={{
                position: "relative",
                marginBottom: "3rem",
              }}
            >
              {/* Timeline dot */}
              <div
                style={{
                  position: "absolute",
                  left: "-2.75rem",
                  top: "1rem",
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: job.current
                    ? "var(--accent-cyan)"
                    : "var(--accent-violet)",
                  border: "2px solid var(--bg-primary)",
                  boxShadow: job.current
                    ? "0 0 12px rgba(0, 212, 255, 0.7)"
                    : "0 0 12px rgba(124, 58, 237, 0.5)",
                }}
              />

              <div className="glass-card" style={{ padding: "2rem" }}>
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: 700,
                        fontSize: "1.2rem",
                        color: "var(--text-primary)",
                        marginBottom: "0.3rem",
                      }}
                    >
                      {job.role}
                    </h3>
                    <p
                      style={{
                        color: job.current
                          ? "var(--accent-cyan)"
                          : "var(--accent-violet)",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                      }}
                    >
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.4rem" }}>
                    <span
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                        background: "rgba(255,255,255,0.05)",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {job.period}
                    </span>
                    {job.current && (
                      <span
                        style={{
                          fontSize: "0.72rem",
                          padding: "0.2rem 0.65rem",
                          borderRadius: "9999px",
                          background: "rgba(74, 222, 128, 0.15)",
                          border: "1px solid rgba(74, 222, 128, 0.4)",
                          color: "#4ade80",
                          fontFamily: "JetBrains Mono, monospace",
                        }}
                      >
                        ● Current
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullet points */}
                <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                  {job.description.map((desc, di) => (
                    <li
                      key={di}
                      style={{
                        display: "flex",
                        gap: "0.75rem",
                        color: "var(--text-secondary)",
                        fontSize: "0.92rem",
                        lineHeight: 1.75,
                        marginBottom: "0.6rem",
                      }}
                    >
                      <span
                        style={{
                          color: "var(--accent-cyan)",
                          marginTop: "0.1rem",
                          flexShrink: 0,
                        }}
                      >
                        ▸
                      </span>
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .timeline-line {
            left: 0.5rem !important;
          }
          .timeline-container {
            padding-left: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
