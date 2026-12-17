"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import styles from "./MedicalSpecialities.module.css";
import boneIcon from "@/src/assets/images/icons/bone.png";
import eyeIcon from "@/src/assets/images/icons/eye.png";
import toothIcon from "@/src/assets/images/icons/tooth.png";
import traumaImage from "@/src/assets/images/specialities/trauma-orthopaedics.jpg";
import ophthalmologyImage from "@/src/assets/images/specialities/ophthalmology.jpg";
import dentistryImage from "@/src/assets/images/specialities/implant-dentistry.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const specialities = [
  {
    id: "trauma-orthopaedics",
    title: "Trauma & Orthopaedics",
    image: traumaImage,
    icon: boneIcon,
    alt: "Orthopaedic surgeon reviewing an X-ray with a patient",
    description:
      "Explore specialist care for knee and hip conditions, joint pain, mobility concerns and orthopaedic needs. Connect with experienced orthopaedic surgeons to understand suitable treatment options, from joint assessments to advanced surgical procedures.",
  },
  {
    id: "ophthalmology",
    title: "Ophthalmology",
    image: ophthalmologyImage,
    icon: eyeIcon,
    alt: "Ophthalmologist examining a patient's eyes",
    description:
      "Access detailed eye assessments for vision concerns, comprehensive eye evaluations and advanced ophthalmic care, with guidance tailored to individual needs.",
  },
  {
    id: "implant-dentistry",
    title: "Implant Dentistry",
    image: dentistryImage,
    icon: toothIcon,
    alt: "Dentist treating a smiling patient",
    description:
      "Personalised dental consultations, implant treatment planning and restorative care focused on improving oral health, restoring smiles and supporting long-term dental wellbeing.",
  },
];

// Card width ratios
const CARD_WIDTHS = ["100%", "92%", "82%"];

// Spacing between exposed card edges
const PEEK_X = 0;
const PEEK_Y = 88;
const CARD_GAP = 12;

export default function MedicalSpecialities() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(section);

      /* =========================================
         DESKTOP: PINNED STACKED CARD ANIMATION
      ========================================= */

      mm.add(
        "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = q("[data-card]");

          if (cards.length !== 3) return;

          // Initial card positions and widths
          cards.forEach((card, index) => {
            gsap.set(card, {
              width: CARD_WIDTHS[index],
              right: 0,
              left: "auto",
              x: 0,
              y: 0,
              yPercent: index === 0 ? 0 : 110,
              opacity: 1,
              zIndex: index + 1,
            });
          });

          // Intro animation
          gsap.from(q("[data-intro]"), {
            opacity: 1,
            y: 25,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });

          // Card deck entrance
          gsap.from(q("[data-deck]"), {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });

          // Scroll-controlled timeline
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * 3}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Card 2 and Card 3 move upward one by one.
          cards.forEach((card, index) => {
            if (index === 0) return;

            const position = index - 1;

            // Incoming card slides up from below.
            timeline.to(
              card,
              {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                ease: "none",
              },
              position,
            );

            // Older cards shift slightly left and upward.
            // Their right edge remains aligned with the deck.
            cards.slice(0, index).forEach((olderCard, oldIndex) => {
              const depth = index - oldIndex;

              timeline.to(
                olderCard,
                {
                  x: -(depth * PEEK_X),
                  y: -(depth * (PEEK_Y + CARD_GAP)),
                  duration: 1,
                  ease: "none",
                },
                position,
              );
            });
          });

          const topY = -(2 * (PEEK_Y + CARD_GAP));

          // Middle card goes up first
          timeline.to(cards[1], {
            y: topY,
            duration: 0.6,
            ease: "power1.inOut",
          });

          timeline.to(cards[2], {
            y: topY,
            duration: 0.6,
            ease: "power1.inOut",
          });

          timeline.to({}, { duration: 0.3 });
        },
      );

      mm.add("(max-width: 991.98px), (prefers-reduced-motion: reduce)", () => {
        const cards = q("[data-card]");
        const introAndCards = q("[data-intro], [data-card]");

        // Clear desktop pin transforms so cards/images are visible on resize
        gsap.set(cards, {
          clearProps: "all",
        });
        gsap.set(introAndCards, {
          opacity: 1,
          y: 0,
          x: 0,
          yPercent: 0,
          xPercent: 0,
        });

        gsap.fromTo(
          introAndCards,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
              toggleActions: "play none none none",
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="specialities-heading"
      id="specialities"
    >
      <div className="container-fluid px-0">
        <div className={`row g-0 ${styles.stage}`}>
          {/* LEFT CONTENT */}
          <div className={`col-lg-5 col-12 ${styles.left}`}>
            <div className={styles.leftContent}>
              <span className="section-title" data-intro>
                <span></span>
                Our Medical Specialitiessssssssss
              </span>

              <h2
                id="specialities-heading"
                className={styles.heading}
                data-intro
              >
                <span className={styles.accent}>Three Specialities</span>
                <br />
                One Commitment To Your Wellbeing.
              </h2>

              <a href="#specialities-list" className="commonBtn " data-intro>
                Explore Our Specialities
                <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT CARD PANEL */}
          <div className={`col-lg-7 col-12 px-0`}>
            <div className={styles.deck} data-deck id="specialities-list">
              {specialities.map((item, index) => (
                <article
                  key={item.id}
                  data-card
                  className={`${styles.card} ${styles[`card${index + 1}`]}`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className={styles.cardIcon}
                    width={420}
                    height={420}
                  />

                  <div className={styles.media}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 991px) 90vw, 50vw"
                      className={styles.img}
                      priority={index === 0}
                    />
                  </div>

                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>

                    <p className={styles.cardText}>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
