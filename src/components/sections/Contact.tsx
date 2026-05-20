"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { siteOwner } from "@/lib/data/resume";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
} as const;

const contactLinks = [
  {
    icon: "📧",
    label: "Email",
    value: siteOwner.email,
    href: `mailto:${siteOwner.email}`,
    color: "#00d4ff",
  },
  {
    icon: "📱",
    label: "Phone",
    value: siteOwner.phone,
    href: `tel:${siteOwner.phone}`,
    color: "#7c3aed",
  },
  {
    icon: "⚡",
    label: "GitHub",
    value: "github.com/mksmmirhs",
    href: siteOwner.github,
    color: "#ec4899",
  },
  {
    icon: "📍",
    label: "Location",
    value: siteOwner.location,
    href: "#",
    color: "#f59e0b",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${siteOwner.email}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.85rem 1.1rem",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid var(--border-subtle)",
    borderRadius: "10px",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    fontFamily: "Inter, sans-serif",
    outline: "none",
    transition: "border-color 0.3s ease",
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding"
      style={{ maxWidth: "1200px", margin: "0 auto" }}
      aria-label="Contact section"
    >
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
          05. Contact
        </span>
      </motion.div>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="section-heading"
        style={{ textAlign: "center", marginBottom: "1rem" }}
      >
        Let's{" "}
        <span className="gradient-text">Work Together</span>
      </motion.h2>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="section-subheading"
        style={{ textAlign: "center", margin: "0 auto 3.5rem" }}
      >
        Have a project in mind? I'd love to hear about it. Let's build something
        amazing together.
      </motion.p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "3rem",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Left — contact info */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="glass-card"
            style={{ padding: "2rem", marginBottom: "1.5rem" }}
          >
            <h3
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                marginBottom: "1.5rem",
                color: "var(--text-primary)",
              }}
            >
              Contact Information
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    textDecoration: "none",
                    padding: "0.75rem",
                    borderRadius: "10px",
                    background: `${link.color}08`,
                    border: `1px solid ${link.color}20`,
                    transition: "all 0.3s ease",
                  }}
                >
                  <span
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "8px",
                      background: `${link.color}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                      flexShrink: 0,
                    }}
                  >
                    {link.icon}
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "0.72rem",
                        color: link.color,
                        marginBottom: "0.2rem",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {link.label}
                    </p>
                    <p
                      style={{
                        color: "var(--text-primary)",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                      }}
                    >
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Availability badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
            className="glass-card"
            style={{
              padding: "1.25rem 1.5rem",
              borderColor: "rgba(74, 222, 128, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#4ade80",
                flexShrink: 0,
                boxShadow: "0 0 10px rgba(74, 222, 128, 0.7)",
                animation: "pulseGlow 2s infinite",
              }}
            />
            <div>
              <p
                style={{
                  fontWeight: 600,
                  color: "#4ade80",
                  fontSize: "0.9rem",
                  marginBottom: "0.2rem",
                }}
              >
                Available for hire
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem" }}>
                Open to freelance & full-time roles
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right — contact form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.15 }}
        >
          {submitted ? (
            <div
              className="glass-card"
              style={{
                padding: "3rem 2rem",
                textAlign: "center",
                borderColor: "rgba(0, 212, 255, 0.3)",
              }}
            >
              <div
                style={{ fontSize: "3rem", marginBottom: "1rem" }}
              >
                🚀
              </div>
              <h3
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  marginBottom: "0.75rem",
                }}
                className="gradient-text"
              >
                Message Sent!
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Your email client should have opened. I'll get back to you
                within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-card"
              style={{ padding: "2rem" }}
              id="contact-form"
            >
              <h3
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  marginBottom: "1.5rem",
                  color: "var(--text-primary)",
                }}
              >
                Send a Message
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
                className="form-row"
              >
                <div>
                  <label
                    htmlFor="name"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      color: "var(--text-secondary)",
                      marginBottom: "0.4rem",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      color: "var(--text-secondary)",
                      marginBottom: "0.4rem",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={inputStyle}
                  />
                </div>
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  htmlFor="subject"
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.4rem",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration..."
                  style={inputStyle}
                />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  htmlFor="message"
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.4rem",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>
              <motion.button
                type="submit"
                className="btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{ width: "100%", justifyContent: "center" }}
                id="submit-contact"
              >
                <span style={{ position: "relative", zIndex: 1 }}>
                  Send Message →
                </span>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
