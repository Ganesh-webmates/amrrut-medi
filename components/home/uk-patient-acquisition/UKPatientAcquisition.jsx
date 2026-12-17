
"use client";

import Image from "next/image";
import {FaStethoscope, FaUsers, FaMicrophone, FaVideo,} from "react-icons/fa";
import styles from "./UKPatientAcquisition.module.css";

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
  return (
    <section className={styles.acquisitionSection}>
      <div className="container">
        <div className={styles.acquisitionWrapper}>

          {/* LEFT IMAGE */}
          <div className={styles.imageWrapper}>
            <Image
              src="/images/uk-patient-acquisition.jpg"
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
              <span className="section-title" data-intro><span></span> UK Patient Acquisition</span>
              

              {/* HEADING */}
              <h2 className={styles.heading}>
                How We Reach &
                <span>Qualify UK Patients</span>
              </h2>

              {/* ACQUISITION LIST */}
              <div className={styles.methodList}>
                {acquisitionMethods.map((item) => (
                  <div className={styles.methodItem} key={item.id}>

                    <div className={styles.iconWrapper}>
                      {item.icon}
                    </div>

                    <div className={styles.methodContent}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                  </div>
                ))}
              </div>

              {/* CTA */}
              <a href="#contact" className={`commonBtn ${styles.consultationBtn}`}>Book a Consultation</a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
