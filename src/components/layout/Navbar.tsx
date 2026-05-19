"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { RootState } from "@/lib/store";
import { closeMenu, toggleMenu } from "@/lib/slices/navSlice";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const { menuOpen } = useSelector((state: RootState) => state.nav);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 2rem",
        height: "4.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(6, 6, 16, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: 700,
            fontSize: "1.3rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2rem",
              height: "2rem",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
              fontSize: "1rem",
              fontWeight: 800,
            }}
          >
            M
          </span>
          <span className="gradient-text">Merajul</span>
          <span style={{ color: "var(--text-secondary)" }}>Islam</span>
        </motion.div>
      </Link>

      {/* Desktop nav */}
      <nav
        style={{
          display: "flex",
          gap: "0.25rem",
          alignItems: "center",
        }}
        className="hidden-mobile"
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              textDecoration: "none",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "var(--text-secondary)",
              transition: "all 0.2s ease",
              position: "relative",
            }}
            className="nav-link"
          >
            {link.label}
          </Link>
        ))}
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            marginLeft: "0.5rem",
            padding: "0.5rem 1.25rem",
            borderRadius: "9999px",
            background: "linear-gradient(135deg, #7c3aed, #00d4ff)",
            color: "white",
            fontWeight: 600,
            fontSize: "0.85rem",
            textDecoration: "none",
          }}
        >
          Hire Me
        </motion.a>
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => dispatch(toggleMenu())}
        aria-label="Toggle navigation menu"
        style={{
          background: "none",
          border: "1px solid var(--border-subtle)",
          borderRadius: "8px",
          padding: "0.5rem",
          cursor: "pointer",
          display: "none",
          flexDirection: "column",
          gap: "4px",
        }}
        className="show-mobile"
        id="mobile-menu-button"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{
              rotate:
                menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
              y:
                menuOpen && i === 0 ? 8 : menuOpen && i === 2 ? -8 : 0,
              opacity: menuOpen && i === 1 ? 0 : 1,
            }}
            style={{
              display: "block",
              width: "20px",
              height: "2px",
              background: "var(--text-primary)",
              borderRadius: "2px",
              transformOrigin: "center",
            }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: "4.5rem",
              left: 0,
              right: 0,
              background: "rgba(6, 6, 16, 0.97)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--border-subtle)",
              padding: "1rem 2rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => dispatch(closeMenu())}
                style={{
                  textDecoration: "none",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  fontSize: "1rem",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile {
            display: none !important;
          }
          .show-mobile {
            display: flex !important;
          }
        }
        .nav-link:hover {
          color: var(--accent-cyan) !important;
          background: rgba(0, 212, 255, 0.08);
        }
      `}</style>
    </motion.header>
  );
}
