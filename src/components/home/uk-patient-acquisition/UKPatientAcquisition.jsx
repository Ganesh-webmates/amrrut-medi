"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaStethoscope, FaUsers, FaMicrophone, FaVideo } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./UKPatientAcquisition.module.css";
import ukPatientImage from "@/src/assets/images/uk-patient-acquisition.jpg";

gsap.registerPlugin(ScrollTrigger);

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

    return () => ctx.revert();
  }, []);

  return (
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
              <span className="section-title acquisitionContentAnim" data-intro>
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
              <a
                href="#contact"
                className={`commonBtn ${styles.consultationBtn} acquisitionContentAnim`}
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
