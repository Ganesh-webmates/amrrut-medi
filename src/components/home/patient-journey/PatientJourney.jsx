import { useRef } from "react";
import { FaPlane } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import styles from "./PatientJourney.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const journeySteps = [
  {
    title: "UK Home Visit",
    description:
      "Our UK team connects with you personally, helps collect your medical scans and lab reports, and coordinates the necessary consent and documentation to begin your journey.",
  },
  {
    title: "48-Hr Review",
    description:
      "Your medical records are shared with the relevant clinical specialists for review, followed by a video consultation, treatment estimate and assistance with visa-related documentation.",
  },
  {
    title: "VIP Arrival",
    description:
      "From the moment you arrive in Mumbai, our team coordinates your airport pickup, provides a dedicated escort and supports you with local travel and hospital arrangements.",
  },
  {
    title: "Surgery & Care",
    description:
      "We coordinate your hospital appointments, treatment scheduling and admission arrangements with our clinical partners, while helping organise your recovery and stay in Mumbai.",
  },
  {
    title: "UK Handover",
    description:
      "Before your return, we coordinate fit-to-fly documentation, discharge records and post-treatment follow-up arrangements to help ensure continuity of care back in the UK.",
  },
];

export default function PatientJourney() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const steps = gsap.utils.toArray(
        `.${styles.journeyStep}`,
        section
      );

      const progressLine = section.querySelector(
        `.${styles.progressLine}`
      );

      const plane = section.querySelector(
        `.${styles.timelinePlane}`
      );

      const mm = gsap.matchMedia();

      /* =====================================
         DESKTOP / NORMAL MOTION
      ===================================== */

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Initial progress
          gsap.set(progressLine, {
            scaleY: 0,
            transformOrigin: "top center",
          });

          gsap.set(plane, {
            top: "0%",
          });

          // Progress line fills while scrolling
          gsap.to(progressLine, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 65%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          });

          // Airplane follows the progress line
          gsap.to(plane, {
            top: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 65%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          });

          // Individual step animations
          steps.forEach((step) => {
            const content = step.querySelector(
              `.${styles.stepContent}`
            );

            gsap.fromTo(
              content,
              {
                opacity: 0.45,
                y: 20,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: step,
                  start: "top 78%",
                  once: true,
                },
              }
            );

            ScrollTrigger.create({
              trigger: step,
              start: "top 75%",
              onEnter: () => {
                step.classList.add(styles.active);
              },
              onEnterBack: () => {
                step.classList.add(styles.active);
              },
              onLeaveBack: () => {
                step.classList.remove(styles.active);
              },
            });
          });
        }
      );

      /* =====================================
         REDUCED MOTION
      ===================================== */

      mm.add("(prefers-reduced-motion: reduce)", () => {
        steps.forEach((step) => {
          step.classList.add(styles.active);
        });

        gsap.set(progressLine, {
          scaleY: 1,
        });

        gsap.set(plane, {
          top: "100%",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.journeySection}
      id="patient-journey"
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className={styles.sectionHeader}>
          <span className="section-title" data-intro><span></span>  HIGH-TOUCH UK ONBOARDING</span>
          <h2 className="title">Five Steps. <span> One Personalised Journey.</span></h2>
        </div>

        {/* JOURNEY PANEL */}
        <div className={styles.journeyPanel}>

          {/* VERTICAL TIMELINE */}
          <div className={styles.progressTrack}>
            <div className={styles.progressLine}></div>

            {/* MOVING AIRPLANE */}
            <div className={styles.timelinePlane}>
              <FaPlane aria-hidden="true" />
            </div>
          </div>

          {/* JOURNEY STEPS */}
          {journeySteps.map((step, index) => (
            <div
              className={styles.journeyStep}
              key={step.title}
            >
              {/* STEP NUMBER */}
              <div className={styles.stepNumber}>
                {index + 1}
              </div>

              {/* STEP DETAILS */}
              <div className={styles.stepContent}>
                <div className={styles.stepDetails}>
                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>

                <div className={styles.stepDivider}></div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
