
import React from "react";
import Link from "next/link";
import styles from "./PatientCare.module.css";
import Link from "next/link";

const PatientCare = () => {
  return (
    <section className={styles.patientCareSection}>
      <div className={`${styles.backgroundImage} patientCareBg`} />

      <div className={styles.overlay}></div>

      <div className="container">
        <div className={`${styles.content} patientCareContent`}>
          <span className="section-title">
            <span></span>
            Care that connects countries
          </span>

          <h2 className="title titleAnim">
            We believe every patient deserves access to the right medical
            expertise, thoughtful guidance and personal attention. By
            connecting UK patients with experienced specialists in Mumbai,
            we make the journey towards treatment more informed, coordinated
            and reassuring.
          </h2>

          <Link href="/about-us" className="commonBtn">
            Discover Amrrut Medi
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PatientCare;
