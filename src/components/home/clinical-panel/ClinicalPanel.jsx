import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ClinicalPanel.module.css";
import doctorImage from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";
const doctors = [
  {
    id: 1,
    image: doctorImage,
    imageAlt: "Dr. Dhananjay Parab",
    qualification: "MBBS, DNB Ortho, Joint Fellowship",
    name: "DR. DHANANJAY PARAB",
    speciality: "Knee & hip surgeon",
    experience: "5000+ CASES",
  },
  {
    id: 2,
    image: doctorImage,
    imageAlt: "Dr. Saumil Sheth",
    qualification: "MS, DNB, FRCS, FICO",
    name: "DR. SAUMIL SHETH",
    speciality: "ASG Envision Eye",
    experience: "25+ YEARS",
  },
  {
    id: 3,
    image: doctorImage,
    imageAlt: "Dr. Namrata Shah",
    qualification: "Implant & cosmetic dentistry leader",
    name: "DR. NAMRATA SHAH",
    speciality: "Shreeji Dental",
    experience: "21+ YEARS",
  },
];
const ClinicalPanel = () => {
  return (
    <section
      className={styles.clinicalSection}
      id="clinical-panel"
    >
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className="section-title clinicalAnim" data-intro>
            <span></span> Our Medical Specialities
          </span>
          <h2 className="title clinicalAnim">
            Meet The Amrrut Medi Mumbai Clinical Panel
          </h2>
        </div>
        <div className="row g-4">
          {doctors.map((doctor) => (
            <div className="col-lg-4 col-md-6 col-12" key={doctor.id}>
              <article className={`${styles.doctorCard} clinicalAnim`}>
                <Link href="/specialists/specialist-detail" className="d-block">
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
                </Link>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ClinicalPanel;
