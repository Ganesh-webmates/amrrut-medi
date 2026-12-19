import Image from "next/image";
import React from "react";
import trauma from "@/src/assets/images/specialities/trauma-orthopaedics.jpg";
import styles from "@/src/components/about-us/about-medi/AboutMedi.module.css";

const AboutPurpose = () => {
  return (
    <>
      {/* <section
        className={`${styles.aboutPagePurpose}`}
        aria-labelledby="about-purpose-title"
      >
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6 order-lg-1">
              <span className="section-title contentAnim">
                <span></span> OUR PURPOSE
              </span>
              <h2 className="title contentAnim" id="about-purpose-title">
                Making Specialist <br />{" "}
                <span>Healthcare More Accessible.</span>
              </h2>
              <p className="p-content contentAnim">
                We aim to bridge the gap between patients seeking specialised
                treatment in the UK and the medical expertise available in
                Mumbai.
              </p>
              <p className="p-content contentAnim">
                By bringing medical coordination and personal assistance
                together, we help patients explore suitable treatment options
                with greater clarity and confidence.
              </p>
              <p className="p-content mb-0 contentAnim">
                Our focus remains on making the healthcare journey more
                approachable, organised and patient-centred.
              </p>
            </div>
            <div className="col-12 col-lg-6 order-lg-2">
              <div className={`${styles.aboutPageMedia} img-zoom contentAnim`}>
                <Image
                  className="zoom"
                  src={trauma}
                  alt="Doctor reviewing a diagnostic scan with a patient"
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section
        className={`${styles.aboutPageDifference} mt-5`}
        aria-labelledby="about-difference-title"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-9 text-center mb-5">
              <span className="section-title contentAnim">
                <span></span> WHAT MAKES AMRRUT MEDI DIFFERENT?
              </span>
              <h2 className="title contentAnim titleAnim" id="about-difference-title">
                More Than Medical Connections. <br />{" "}
                <span>A Complete Support Approach.</span>
              </h2>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageDifferenceCard}`}
              >
                <span className={`${styles.aboutPageNumber}`}>01</span>
                <h3 className="div-title">Focused Medical Specialities</h3>
                <p className="p-content contentAnim">
                  We concentrate on three specialised healthcare areas: knee
                  replacement, eye care and advanced dental treatments. This
                  focused approach helps patients connect with relevant medical
                  specialists.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageDifferenceCard}`}
              >
                <span className={`${styles.aboutPageNumber}`}>02</span>
                <h3 className="div-title">Specialist-Led Connections</h3>
                <p className="p-content contentAnim">
                  We facilitate access to the Mumbai clinical panel, helping
                  patients explore suitable specialists and treatment pathways
                  based on their requirements.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageDifferenceCard}`}
              >
                <span className={`${styles.aboutPageNumber}`}>03</span>
                <h3 className="div-title">Personalised Assistance</h3>
                <p className="p-content contentAnim">
                  Every patient&apos;s circumstances are different. We
                  prioritise individual attention, clear communication and
                  assistance throughout the treatment journey.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-6 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageDifferenceCard}`}
              >
                <span className={`${styles.aboutPageNumber}`}>04</span>
                <h3 className="div-title">Coordinated Medical Travel</h3>
                <p className="p-content ">
                  From initial discussions and medical review to arrival
                  arrangements and treatment coordination, we help organise the
                  key stages of travelling from the UK to Mumbai for healthcare.
                </p>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-6 contentAnim">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageDifferenceCard}`}
              >
                <span className={`${styles.aboutPageNumber}`}>05</span>
                <h3 className="div-title">Support Beyond Treatment</h3>
                <p className="p-content ">
                  Our assistance extends beyond the medical appointment, helping
                  patients navigate their return journey and the next steps in
                  their care.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPurpose;
