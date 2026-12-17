import React, { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./ClinicalPanel.module.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const doctors = [
  {
    id: 1,
    image: "/images/doctors/dr-dhananjay-parab.jpg",
    imageAlt: "Dr. Dhananjay Parab",
    qualification: "MBBS, DNB Ortho, Joint Fellowship",
    name: "DR. DHANANJAY PARAB",
    speciality: "Knee & hip surgeon",
    experience: "5000+ CASES",
  },
  {
    id: 2,
    image: "/images/doctors/dr-dhananjay-parab.jpg",
    imageAlt: "Dr. Saumil Sheth",
    qualification: "MS, DNB, FRCS, FICO",
    name: "DR. SAUMIL SHETH",
    speciality: "ASG Envision Eye",
    experience: "25+ YEARS",
  },
  {
    id: 3,
    image: "/images/doctors/dr-dhananjay-parab.jpg",
    imageAlt: "Dr. Namrata Shah",
    qualification: "Implant & cosmetic dentistry leader",
    name: "DR. NAMRATA SHAH",
    speciality: "Shreeji Dental",
    experience: "21+ YEARS",
  },
];

const ClinicalPanel = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".clinicalAnim", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.clinicalSection}
      id="clinical-panel"
    >
      <div className="container">
        {/* SECTION HEADING */}
        <div className={styles.sectionHeader}>
          <span className="section-title clinicalAnim" data-intro>
            <span></span> Our Medical Specialities
          </span>
          <h2 className="title clinicalAnim">
            Meet The Amrrut Medi Mumbai Clinical Panel
          </h2>
        </div>

        {/* DOCTOR CARDS */}
        <div className="row g-4">
          {doctors.map((doctor) => (
            <div className="col-lg-4 col-md-6 col-12" key={doctor.id}>
              <article className={`${styles.doctorCard} clinicalAnim`}>
                <div className={styles.doctorImage}>
                  <Image
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    fill
                    className={styles.image}
                  />
                </div>

                <div className={styles.doctorInfo}>
                  <span className="small-text">{doctor.qualification}</span>

                  <h3 className="div-sub-title">{doctor.name}</h3>

                  <p className={`small-text ${styles.speciality}`}>
                    {doctor.speciality}
                  </p>

                  <div className={styles.cardDivider}></div>

                  <div className={styles.experience}>
                    <span className={styles.experienceIcon}></span>
                    <span>{doctor.experience}</span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicalPanel;
