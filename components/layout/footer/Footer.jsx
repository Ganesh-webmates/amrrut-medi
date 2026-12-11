import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";
import FooterLogo from "../../../public/images/amrrut-logo.png";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footerSection}>

      <div className="container">
        <div className={`row ${styles.footerTop}`}>

          {/* BRAND COLUMN */}
          <div className="col-lg-4 col-md-6 col-12">
            <div className={styles.footerBrand}>

              <Link href="/" className={styles.footerLogo}>
                <Image
                  src={FooterLogo}
                  alt="Amrrut Medi Assistance"
                  priority
                />
              </Link>

              <p className={styles.footerDescription}>
                Connecting UK patients with trusted medical specialists
                in Mumbai, with personalised support throughout their
                healthcare journey.
              </p>

              {/* SOCIAL LINKS */}
              <div className={styles.socialLinks}>

                <Link
                  href="#"
                  aria-label="WhatsApp"
                  className={styles.socialIcon}
                >
                  <FaWhatsapp aria-hidden="true" />
                </Link>

                <Link
                  href="#"
                  aria-label="Facebook"
                  className={styles.socialIcon}
                >
                  <FaFacebookF aria-hidden="true" />
                </Link>

                <Link
                  href="#"
                  aria-label="Instagram"
                  className={styles.socialIcon}
                >
                  <FaInstagram aria-hidden="true" />
                </Link>

              </div>

              <div className={styles.locationText}>
                UK | MUMBAI, INDIA
              </div>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>QUICK LINKS</h4>

              <ul className={styles.footerLinks}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="#about">About Us</Link></li>
                <li><Link href="#treatment">Treatment</Link></li>
                <li><Link href="#how-it-works">How its Work</Link></li>
                <li><Link href="#contact">Contact Us</Link></li>
                <li><Link href="#faqs">Frequently Asked Questions</Link></li>
              </ul>
            </div>
          </div>

          {/* SPECIALITIES */}
          <div className="col-lg-3 col-md-6 col-12">
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>OUR SPECIALITIES</h4>

              <ul className={styles.footerLinks}>
                <li>
                  <Link href="#trauma-orthopaedics">
                    Trauma &amp; Orthopaedics
                  </Link>
                </li>
                <li>
                  <Link href="#ophthalmology">
                    Ophthalmology
                  </Link>
                </li>
                <li>
                  <Link href="#implant-dentistry">
                    Implant Dentistry
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* CONTACT INFORMATION */}
          <div className="col-lg-2 col-md-6 col-12">
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>Contact Information</h4>

              <div className={styles.contactPerson}>
                <h5>Anooj Awasthi</h5>
                <span>Founder &amp; Managing Director</span>
              </div>

              <Link
                href="tel:+447721881487"
                className={styles.contactItem}
              >
                <FiPhone aria-hidden="true" />
                <span>+44 7721 881487</span>
              </Link>

              <Link
                href="mailto:info@amrrutmed.com"
                className={styles.contactItem}
              >
                <FiMail aria-hidden="true" />
                <span>info@amrrutmed.com</span>
              </Link>

            </div>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className={styles.footerBottom}>
          <div className="row align-items-center">

            <div className="col-lg-7 col-12">
              <p className={styles.copyright}>
                © 2026 Amrrut Medi. All Rights Reserved.
                <span> | Design By Goyal Infotech</span>
              </p>
            </div>

            <div className="col-lg-5 col-12">
              <div className={styles.legalLinks}>
                <Link href="#terms">Term of Use</Link>
                <span>|</span>
                <Link href="#privacy">Privacy Policy</Link>
                <span>|</span>
                <Link href="#compliance">Compliance</Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
