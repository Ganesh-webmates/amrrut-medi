import React from "react";
import styles from "@/src/components/about-us/about-medi/AboutMedi.module.css";
import {
  FaBone,
  FaBullseye,
  FaEye,
  FaHandHoldingHeart,
  FaHeart,
  FaLink,
  FaTooth,
  FaUserCheck,
} from "react-icons/fa";
import { FaShieldHalved } from "react-icons/fa6";

const AboutSpecialities = () => {
  return (
    <>
      <section
        className={`${styles.aboutPageSpecialities}`}
        aria-labelledby="about-specialities-title"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 text-center mb-5">
              <span className="section-title contentAnim">
                <span></span> OUR CORE SPECIALITIES
              </span>
              <h2
                className="title contentAnim titleAnim"
                id="about-specialities-title"
              >
                Three Focused <span>Areas of Healthcare.</span>
              </h2>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageSpecialityCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaBone size={21} />
                </span>
                <h3 className="div-title">Orthopaedics – Knee Replacement</h3>
                <p className="p-content contentAnim">
                  Assistance in accessing specialist consultations and treatment
                  coordination for single and bilateral knee replacement
                  procedures.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageSpecialityCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaEye size={21} />
                </span>
                <h3 className="div-title">Ophthalmology – Eye Care</h3>
                <p className="p-content contentAnim">
                  Connecting patients with specialists for cataract treatment,
                  vision correction and other suitable eye care procedures.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageSpecialityCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaTooth size={21} />
                </span>
                <h3 className="div-title">Dentistry – Advanced Dental Care</h3>
                <p className="p-content contentAnim">
                  Facilitating access to dental specialists for implants,
                  restorative dentistry and other suitable dental treatments.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.aboutPageMission}`}
        aria-label="Our mission and vision"
      >
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-6 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageMissionCard}`}
              >
                <span
                  className={`${styles.aboutPageMissionMark}`}
                  aria-hidden="true"
                >
                  <FaBullseye size={21} />
                </span>
                <span className="section-title contentAnim">
                  <span></span> OUR MISSION
                </span>
                <h2 className="div-title">
                  Making Specialist <span>Healthcare More Accessible.</span>
                </h2>
                <p className="p-content mb-0 contentAnim">
                  To make specialised healthcare more accessible to UK patients
                  by connecting them with appropriate medical expertise in
                  Mumbai and providing thoughtful assistance throughout their
                  treatment journey.
                </p>
              </article>
            </div>
            <div className="col-12 col-lg-6 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageMissionCard} ${styles.isDark}`}
              >
                <span
                  className={`${styles.aboutPageMissionMark}`}
                  aria-hidden="true"
                >
                  <FaEye size={21} />
                </span>
                <span className="section-title">
                  <span></span> OUR VISION
                </span>
                <h2 className="div-title">
                  A Trusted Bridge to Specialist Healthcare.
                </h2>
                <p className="p-content mb-0">
                  To build a trusted bridge between patients and specialist
                  healthcare, where geographical distance does not become a
                  barrier to exploring suitable treatment opportunities.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.aboutPageValues}`}
        aria-labelledby="about-values-title"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 text-center mb-5">
              <span className="section-title contentAnim">
                <span></span> OUR VALUES
              </span>
              <h2 className="title contentAnim titleAnim" id="about-values-title">
                The Principles Behind <br /> <span>Every Patient Journey.</span>
              </h2>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaUserCheck size={21} />
                </span>
                <h3 className="div-title">Patient First</h3>
                <p className="p-content">
                  Every decision begins with understanding the patient&apos;s
                  needs, concerns and expectations.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaShieldHalved size={21} />
                </span>
                <h3 className="div-title">Trust &amp; Transparency</h3>
                <p className="p-content">
                  We believe in clear communication and helping patients make
                  informed healthcare decisions.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaHandHoldingHeart size={21} />
                </span>
                <h3 className="div-title">Personal Attention</h3>
                <p className="p-content">
                  We recognise that every medical journey is different and
                  deserves individual consideration.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaHeart size={21} />
                </span>
                <h3 className="div-title">Care &amp; Commitment</h3>
                <p className="p-content">
                  We are committed to providing organised, thoughtful assistance
                  at every stage of the journey.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaLink size={21} />
                </span>
                <h3 className="div-title">Meaningful Connections</h3>
                <p className="p-content">
                  We bring patients and medical professionals together to help
                  make specialised healthcare more accessible.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSpecialities;
