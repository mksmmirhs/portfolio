"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data/resume";
import dynamic from "next/dynamic";

const SkillsOrbit = dynamic(() => import("@/components/3d/SkillsOrbit"), {
  ssr: false,
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
} as const;

const skillCategories = [
  { key: "languages", label: "Languages", icon: "💻", color: "#00d4ff" },
  { key: "frontend", label: "Frontend", icon: "🎨", color: "#ec4899" },
  { key: "backend", label: "Backend", icon: "⚙️", color: "#7c3aed" },
  { key: "databases", label: "Databases", icon: "🗄️", color: "#4db33d" },
  { key: "devops", label: "DevOps", icon: "🐳", color: "#0db7ed" },
  { key: "cloud", label: "Cloud", icon: "☁️", color: "#ff9900" },
  { key: "realtime", label: "Real-Time & Security", icon: "📡", color: "#f59e0b" },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(124, 58, 237, 0.05) 50%, transparent 100%)",
        position: "relative",
      }}
      aria-label="Skills section"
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
            02. Technical Skills
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-heading"
          style={{ textAlign: "center", marginBottom: "1rem" }}
        >
          <span className="gradient-text">Technology</span> Arsenal
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="section-subheading"
          style={{ textAlign: "center", margin: "0 auto 3rem" }}
        >
          A comprehensive stack for building modern, scalable web applications
          from frontend to deployment.
        </motion.p>

        {/* 3D orbit canvas */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: "3rem" }}
        >
          <SkillsOrbit />
        </motion.div>

        {/* Skill categories grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {skillCategories.map((cat, catIdx) => (
            <motion.article
              key={cat.key}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.1 * catIdx }}
              className="glass-card"
              style={{ padding: "1.5rem" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                }}
              >
                <span
                  style={{
                    fontSize: "1.3rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "10px",
                    background: `${cat.color}20`,
                    border: `1px solid ${cat.color}40`,
                  }}
                >
                  {cat.icon}
                </span>
                <h3
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: cat.color,
                  }}
                >
                  {cat.label}
                </h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {(skills as Record<string, string[]>)[cat.key]?.map((skill) => (
                  <span key={skill} className="tech-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
