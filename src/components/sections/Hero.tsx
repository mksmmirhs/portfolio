"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { siteOwner } from "@/lib/data/resume";

const HeroCanvas = dynamic(() => import("@/components/3d/HeroCanvas"), {
  ssr: false,
});

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
} as const;

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero section"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "0 1.5rem",
      }}
    >
      {/* 3D canvas */}
      <HeroCanvas />

      {/* Radial gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 80% at 50% -10%, rgba(124, 58, 237, 0.15) 0%, transparent 60%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {/* Badge */}
        <motion.div variants={item}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 1.2rem",
              borderRadius: "9999px",
              background: "rgba(124, 58, 237, 0.15)",
              border: "1px solid rgba(124, 58, 237, 0.4)",
              fontSize: "0.8rem",
              fontFamily: "JetBrains Mono, monospace",
              color: "var(--accent-cyan)",
              marginBottom: "1.5rem",
              letterSpacing: "0.05em",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#4ade80",
                display: "inline-block",
                animation: "pulseGlow 2s infinite",
              }}
            />
            Available for hire · Dhaka, Bangladesh 🇧🇩
          </span>
        </motion.div>

        {/* H1 — SEO keyword */}
        <motion.h1
          variants={item}
          style={{
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          <span style={{ color: "var(--text-primary)" }}>The Best </span>
          <span className="gradient-text">NestJS Developer</span>
          <br />
          <span style={{ color: "var(--text-primary)" }}>in Bangladesh</span>
        </motion.h1>

        {/* Name */}
        <motion.p
          variants={item}
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            color: "var(--text-secondary)",
            marginBottom: "1.25rem",
            fontFamily: "JetBrains Mono, monospace",
          }}
        >
          Hi, I'm{" "}
          <span style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
            Mohammed Merajul Islam
          </span>{" "}
          — Full Stack Developer
        </motion.p>

        {/* Summary */}
        <motion.p
          variants={item}
          style={{
            fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
            color: "var(--text-secondary)",
            maxWidth: "650px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.8,
          }}
        >
          SEO-optimized fullstack developer specializing in{" "}
          <strong style={{ color: "var(--text-primary)" }}>NestJS</strong>,{" "}
          <strong style={{ color: "var(--text-primary)" }}>Next.js</strong>,
          and <strong style={{ color: "var(--text-primary)" }}>React</strong>.
          Building scalable microservices, real-time apps & enterprise-grade web
          platforms.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={item}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <motion.a
            href="/projects"
            className="btn-primary"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            id="hero-view-projects"
          >
            <span style={{ position: "relative", zIndex: 1 }}>
              View Projects →
            </span>
          </motion.a>
          <motion.a
            href="/contact"
            className="btn-secondary"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            id="hero-hire-me"
          >
            Hire Me
          </motion.a>
          <motion.a
            href={siteOwner.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            id="hero-github"
          >
            ⚡ GitHub
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={item}
          style={{
            position: "absolute",
            bottom: "-8rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--text-secondary)",
              letterSpacing: "0.1em",
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{
              width: "24px",
              height: "40px",
              border: "2px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              paddingTop: "6px",
            }}
          >
            <div
              style={{
                width: "4px",
                height: "8px",
                borderRadius: "2px",
                background: "var(--accent-cyan)",
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Tech tags floating */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "2rem",
          display: "flex",
          gap: "0.5rem",
          flexWrap: "wrap",
          zIndex: 2,
        }}
        className="hidden-mobile"
      >
        {["NestJS", "Next.js", "TypeScript", "React", "MongoDB"].map((tag) => (
          <span key={tag} className="tech-badge">
            {tag}
          </span>
        ))}
      </motion.div>

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
