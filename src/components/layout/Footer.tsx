import Link from "next/link";
import { siteOwner } from "@/lib/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-subtle)",
        padding: "3rem 2rem 2rem",
        background: "rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
          marginBottom: "2rem",
        }}
      >
        {/* Brand */}
        <div>
          <p
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              fontSize: "1.3rem",
              marginBottom: "0.75rem",
            }}
            className="gradient-text"
          >
            Mohammed Merajul Islam
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
            Best NestJS Developer in Bangladesh.<br />
            Building scalable web applications<br />
            from Dhaka, Bangladesh. 🇧🇩
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              marginBottom: "1rem",
              color: "var(--text-primary)",
            }}
          >
            Quick Links
          </h3>
          <nav aria-label="Footer navigation">
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Projects", href: "/projects" },
              { label: "Skills", href: "/skills" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  marginBottom: "0.5rem",
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              marginBottom: "1rem",
              color: "var(--text-primary)",
            }}
          >
            Get In Touch
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
            📧{" "}
            <a
              href={`mailto:${siteOwner.email}`}
              style={{ color: "var(--accent-cyan)", textDecoration: "none" }}
            >
              {siteOwner.email}
            </a>
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
            📍 {siteOwner.location}
          </p>
          <a
            href={siteOwner.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontSize: "0.9rem",
              marginTop: "0.5rem",
              transition: "color 0.2s",
            }}
          >
            ⚡ GitHub Profile
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
          © {year} Mohammed Merajul Islam. All rights reserved.
        </p>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
          Built with{" "}
          <span className="gradient-text" style={{ fontWeight: 600 }}>
            Next.js + Three.js + Framer Motion
          </span>
        </p>
      </div>
    </footer>
  );
}
