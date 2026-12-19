import Image from "next/image";
import React from "react";
import ukPatientAcquisition from "@/src/assets/images/uk-patient-acquisition.jpg";
import styles from "./AboutMedi.module.css";

const AboutMedi = () => {
  return (
    <>
      <section
        className={`${styles.aboutPageSolution}`}
        aria-labelledby="about-solution-title"
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-6 order-lg-2">
              <span className="section-title">
                <span></span> ABOUT AMRRUT MEDI
              </span>

              <h1 className="title bannerAnim" id="about-solution-title">
                Healthcare Without Borders. <br />
                <span>Care That Goes Beyond Treatment.</span>
              </h1>

              <p className="bannerAnim">
                At AMRRUT MEDI, we believe accessing the right medical care
                should feel simple, supported and reassuring. We help patients
                from the UK connect with experienced medical specialists in
                Mumbai, India, making their journey towards treatment more
                organised and comfortable.
              </p>

              <p className="p-content bannerAnim">
                Our approach brings together medical expertise, thoughtful
                coordination and personal assistance to help patients make
                informed decisions about their healthcare.
              </p>

              <p className={`${styles.aboutPageQuote} bannerAnim`}>
                From the initial enquiry to treatment coordination and the
                return journey, we focus on making every step easier to
                navigate.
              </p>
            </div>

            <div className="col-12 col-lg-6 order-lg-1">
              <div
                className={`${styles.aboutPageMedia} img-zoom animateThis curtainRight`}
              >
                <Image
                  className="zoom"
                  src={ukPatientAcquisition}
                  alt="Patient speaking with a doctor about specialist care"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section
        className={`${styles.aboutPageWho}`}
        aria-labelledby="about-who-title"
      >
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-5">
              <div className={`${styles.aboutPageWhoHeading}`}>
                <span className="section-title whoAnim">
                  <span></span> WHO WE ARE
                </span>

                <h2 className="title whoAnim" id="about-who-title">
                  Connecting Patients with the Right Medical Expertise.
                </h2>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className={`${styles.aboutPageWhoContent}`}>
                <p className={`p-content ${styles.aboutPageWhoLead} whoAnim`}>
                  AMRRUT MEDI was developed around a simple purpose: helping
                  patients access specialised healthcare beyond geographical
                  boundaries.
                </p>

                <p className="p-content whoAnim">
                  We facilitate connections between UK patients and specialist
                  medical professionals in Mumbai, focusing on three key areas
                  of healthcare: Orthopaedics, Ophthalmology and Dentistry.
                </p>

                <p className="p-content whoAnim">
                  We understand that travelling abroad for medical treatment
                  involves more than choosing a specialist. It requires clear
                  communication, careful planning and dependable assistance.
                </p>

                <p className="p-content mb-0 whoAnim">
                  That is why we focus on coordinating the different aspects of
                  the medical journey, helping patients and their families feel
                  informed and supported throughout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
};

export default AboutMedi;
