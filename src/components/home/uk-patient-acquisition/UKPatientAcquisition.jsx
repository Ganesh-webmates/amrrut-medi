"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  FaStethoscope,
  FaUsers,
  FaMicrophone,
  FaVideo,
  FaMicroscope,
  FaFolderOpen,
  FaClock,
} from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./UKPatientAcquisition.module.css";
import ukPatientImage from "@/src/assets/images/uk-patient-acquisition.jpg";
import ukHomeVisitImage from "@/src/assets/images/uk-home-visits.jpg";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const onboardingSteps = [
  {
    id: 1,
    icon: <FaUsers aria-hidden="true" />,
    title: "Family Consultation",
    description: "Options and UK GDPR consent",
  },
  {
    id: 2,
    icon: <FaMicroscope aria-hidden="true" />,
    title: "Diagnostics & Samples",
    description: "Bloods, X-ray, MRI, OCT, CBCT",
  },
  {
    id: 3,
    icon: <FaFolderOpen aria-hidden="true" />,
    title: "Digital Case File",
    description: "Sent for 48-hour Mumbai review",
  },
  {
    id: 4,
    icon: <FaVideo aria-hidden="true" />,
    title: "Surgeon Video Call",
    description: "15-minute consult and travel booking",
  },
];

const onboardingHighlights = [
  "UK GDPR consent",
  "48-hour Mumbai review",
  "15-minute surgeon call",
];

const acquisitionMethods = [
  {
    id: 1,
    icon: <FaStethoscope aria-hidden="true" />,
    title: "UK Physio & Osteopath Network",
    description:
      "Direct patient referrals through established physiotherapy and osteopathy clinics.",
  },
  {
    id: 2,
    icon: <FaUsers aria-hidden="true" />,
    title: "British-Indian & NRI Hubs",
    description:
      "Community outreach across London, Harrow and Wembley to connect with potential patients.",
  },
  {
    id: 3,
    icon: <FaMicrophone aria-hidden="true" />,
    title: "Retiree Health Seminars",
    description:
      "Health awareness sessions and discussions through London clubs and GMC advisors.",
  },
  {
    id: 4,
    icon: <FaVideo aria-hidden="true" />,
    title: "Digital Portal & Doctor Videos",
    description:
      "Clear treatment information, transparent pricing and specialist introduction videos.",
  },
];

export default function UKPatientAcquisition() {
  const sectionRef = useRef(null);
  const onboardingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.from(".acquisitionImageAnim", {
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
        .from(
          ".acquisitionContentAnim",
          {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .from(
          ".acquisitionItemAnim",
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.4",
        );
    }, sectionRef);

    const onboardingCtx = gsap.context(() => {
      const onboardingTl = gsap.timeline({
        scrollTrigger: {
          trigger: onboardingRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      onboardingTl
        .from(".onboardingHeaderAnim", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        })
        .from(
          ".onboardingImageAnim",
          {
            x: -40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".onboardingContentAnim",
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.6",
        );
    }, onboardingRef);

    return () => {
      ctx.revert();
      onboardingCtx.revert();
    };
  }, []);

  return (
    <>
      <section ref={sectionRef} className={styles.acquisitionSection}>
        <div className="container">
          <div className={styles.acquisitionWrapper}>
            {/* LEFT IMAGE */}
            <div className={`${styles.imageWrapper} acquisitionImageAnim`}>
              <Image
                src={ukPatientImage}
                alt="Doctor consulting and supporting a patient"
                fill
                sizes="(max-width: 767px) 100vw, 35vw"
                className={styles.patientImage}
              />
            </div>

            {/* RIGHT CONTENT PANEL */}
            <div className={styles.contentPanel}>
              <div className={styles.contentInner}>
                {/* SECTION BADGE */}
                <span
                  className="section-title acquisitionContentAnim"
                  data-intro
                >
                  <span></span> UK Patient Acquisition
                </span>

                {/* HEADING */}
                <h2 className={`${styles.heading} acquisitionContentAnim`}>
                  How We Reach &<span>Qualify UK Patients</span>
                </h2>

                {/* ACQUISITION LIST */}
                <div className={styles.methodList}>
                  {acquisitionMethods.map((item) => (
                    <div
                      className={`${styles.methodItem} acquisitionItemAnim`}
                      key={item.id}
                    >
                      <div className={styles.iconWrapper}>{item.icon}</div>

                      <div className={styles.methodContent}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href="/contact-us"
                  className={`commonBtn ${styles.consultationBtn} acquisitionContentAnim`}
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={onboardingRef}
        className={styles.onboardingSection}
        id="uk-onboarding"
      >
        <div className="container">
          {/* HEADER */}
          <div className={styles.onboardingHeader}>
            <div className={styles.onboardingTitleBlock}>
              <span className="section-title acquisitionContentAnim" data-intro>
                <span></span> HIGH-TOUCH UK ONBOARDING
              </span>
              <h2
                className={`${styles.onboardingHeading} onboardingHeaderAnim`}
              >
                Personal UK Home Visits <span>&amp; Pre-Op Dossier</span>
              </h2>
            </div>

            <p className={`${styles.onboardingIntro} onboardingHeaderAnim`}>
              In-home family consultation builds pre-travel trust
            </p>
          </div>

          <div className={styles.onboardingGrid}>
            {/* VISUAL */}
            <div className={`${styles.onboardingVisual} onboardingImageAnim`}>
              <div className={styles.onboardingImage}>
                <Image
                  src={ukHomeVisitImage}
                  alt="UK family reviewing consultation documents with a care coordinator"
                  sizes="(max-width: 991px) 100vw, 48vw"
                  className={styles.onboardingPhoto}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            </div>

            {/* TIMELINE */}
            <div className={styles.onboardingContent}>
              <ol className={styles.onboardingList}>
                {onboardingSteps.map((step) => (
                  <li
                    className={`${styles.onboardingItem} onboardingContentAnim`}
                    key={step.id}
                  >
                    <span className={styles.onboardingNumber}>
                      {String(step.id).padStart(2, "0")}
                    </span>

                    <div className={styles.onboardingCard}>
                      <span className={styles.onboardingCardIcon}>
                        {step.icon}
                      </span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <ul className={`${styles.onboardingChips} onboardingContentAnim`}>
                {onboardingHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
