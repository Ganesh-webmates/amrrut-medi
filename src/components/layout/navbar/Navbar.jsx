import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/src/assets/images/amrrut-logo.jpg";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`${styles.pageHeader} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className="container">
        <div className={styles.navbar}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image src={logo} alt="Amrrut Medi Assistance" priority />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <Link href="/treatment">Treatment</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/specialists">Specialists</Link>
            <Link href="/how-it-works">How its Work</Link>
            <Link href="/contact-us">Contact Us</Link>
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact-us" className={`${styles.desktopCTA} commonBtn`}>
            Book a Consultation
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            className={`${styles.menuToggle} ${
              menuOpen ? styles.menuToggleActive : ""
            }`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Overlay */}
        <div
          className={`${styles.overlay} ${menuOpen ? styles.overlayActive : ""}`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Right Offcanvas */}
        <div
          className={`${styles.offcanvas} ${menuOpen ? styles.offcanvasActive : ""}`}
          aria-hidden={!menuOpen}
        >
          <div className={styles.offcanvasHeader}>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image src={logo} alt="Amrrut Medi Assistance" />
            </Link>

            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              &times;
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className={styles.mobileNav}>
            <Link href="/about-us" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>

            <Link href="/treatment" onClick={() => setMenuOpen(false)}>
              Treatment
            </Link>

            <Link href="/specialists" onClick={() => setMenuOpen(false)}>
              Specialists
            </Link>

            <Link href="/how-it-works" onClick={() => setMenuOpen(false)}>
              How its Work
            </Link>

            <Link href="/contact-us" onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>
          </nav>

          {/* Mobile CTA */}
          <Link
            href="/contact-us"
            className={styles.mobileCTA}
            onClick={() => setMenuOpen(false)}
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
