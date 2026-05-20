"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { siteOwner, experience, education } from "@/lib/data/resume";
import dynamic from "next/dynamic";

const FloatingGeometry = dynamic(
  () => import("@/components/3d/FloatingGeometry"),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
} as const;

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3+", label: "Major Projects" },
  { value: "10+", label: "Technologies" },
  { value: "2", label: "Companies" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding"
      style={{ position: "relative", maxWidth: "1200px", margin: "0 auto" }}
      aria-label="About section"
    >
      {/* Section label */}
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
            textTransform: "uppercase",
          }}
        >
          01. About Me
        </span>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
        className="about-grid"
      >
        {/* Left — text */}
        <div>
          <motion.h2
            className="section-heading gradient-text"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ marginBottom: "1.5rem" }}
          >
            Full Stack Developer & NestJS Specialist
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.1 }}
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              marginBottom: "1.25rem",
              fontSize: "1rem",
            }}
          >
            I'm <strong style={{ color: "var(--text-primary)" }}>Mohammed Merajul Islam</strong>,
            a results-driven Full Stack Developer based in{" "}
            <strong style={{ color: "var(--accent-cyan)" }}>Dhaka, Bangladesh</strong>.
            With 2+ years of hands-on experience, I build scalable, high-performance
            web applications that make a real difference.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              marginBottom: "1.25rem",
              fontSize: "1rem",
            }}
          >
            My core expertise lies in{" "}
            <strong style={{ color: "var(--text-primary)" }}>NestJS microservices</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>Next.js SSR/SSG</strong>, real-time
            communication systems, and secure authentication architectures. I'm passionate about
            clean code, excellent developer experience, and shipping products that rank well on
            search engines.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              marginBottom: "2rem",
              fontSize: "1rem",
            }}
          >
            Currently working as a Junior Software Developer at{" "}
            <strong style={{ color: "var(--accent-violet)" }}>Zuviar Technologies</strong>,
            where I engineer full-stack applications and SEO-optimized interfaces using
            the latest web technologies.
          </motion.p>

          {/* Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.4 }}
            className="glass-card"
            style={{ padding: "1.25rem 1.5rem" }}
          >
            <p
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.75rem",
                color: "var(--accent-cyan)",
                letterSpacing: "0.1em",
                marginBottom: "0.5rem",
              }}
            >
              🎓 EDUCATION
            </p>
            <p
              style={{
                fontWeight: 600,
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "0.95rem",
                color: "var(--text-primary)",
              }}
            >
              {education[0].degree}
            </p>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.85rem",
                marginTop: "0.25rem",
              }}
            >
              {education[0].institution}, {education[0].location} · {education[0].year}
            </p>
          </motion.div>
        </div>

        {/* Right — 3D + stats */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <FloatingGeometry variant="torus" height="300px" />
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.4 }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginTop: "1.5rem",
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card"
                style={{ padding: "1.25rem", textAlign: "center" }}
              >
                <p
                  className="gradient-text"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: 800,
                    fontSize: "2rem",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.8rem",
                    marginTop: "0.4rem",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
