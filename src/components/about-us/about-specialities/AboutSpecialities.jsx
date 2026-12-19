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
import {
  FaCircleCheck,
  FaEarthEurope,
  FaShieldHalved,
  FaUserDoctor,
} from "react-icons/fa6";

const AboutSpecialities = () => {
  return (
    <>
      {/* <section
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
                <h3 className="div-title">Dr. Dhananjay Parab</h3>
                <span className={`${styles.aboutDoctorContent} contentAnim`}>
                  MBBS, DNB Ortho, Joint Fellowship
                </span>
                <p className="p-content contentAnim">
                  Specialising in knee and hip surgeries, with over 5,000
                  successful cases.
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
                <h3 className="div-title">Dr. Saumil Sheth</h3>
                <span className={`${styles.aboutDoctorContent} contentAnim`}>
                  MS, DNB, FRCS, FICO
                </span>
                <p className="p-content contentAnim">
                  Over 25 years of expertise in implant and cosmetic dentistry,
                  delivering advanced dental care.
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
                <h3 className="div-title">Dr. Namrata Shah</h3>
                <span className={`${styles.aboutDoctorContent} contentAnim`}>
                  Implant & cosmetic dentistry leader
                </span>
                <p className="p-content contentAnim">
                  Over 21 years of expertise in implant and cosmetic dentistry,
                  with a 99% patient satisfaction rate.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section> */}

      <section
        className={`${styles.aboutPagePartnership}`}
        aria-labelledby="about-partnership-title"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 text-center mb-5">
              <span className="section-title">
                <span></span> MUTUAL PARTNERSHIP FRAMEWORK
              </span>
              <h2 className="title" id="about-partnership-title">
                Clear Division <span>of Responsibilities.</span>
              </h2>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPagePartnerCard}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaEarthEurope size={21} />
                </span>
                <h3 className="div-title">
                  Amrrut Med Pvt Ltd <span>(UK &amp; Ground)</span>
                </h3>
                <ul className={`${styles.aboutPagePartnerList}`}>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>UK Outreach:</strong> Home visits and scan
                      collection
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>Travel &amp; Visas:</strong> Visa guidance,
                      flights, hotels
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>Mumbai Escort:</strong> Dedicated English-speaking
                      companion
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>UK Follow-Up:</strong> Post-return GP and physio
                      care
                    </span>
                  </li>
                </ul>
              </article>
            </div>
            <div className="col-12 col-lg-6">
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPagePartnerCard} ${styles.isClinical}`}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <FaUserDoctor size={21} />
                </span>
                <h3 className="div-title">
                  Mumbai Clinical Partners <span>(Clinical Care)</span>
                </h3>
                <ul className={`${styles.aboutPagePartnerList}`}>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>48-Hour Review:</strong> Video consult and visa
                      letter
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>Fixed Quotes:</strong> Transparent all-inclusive
                      pricing
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>VIP Scheduling:</strong> Zero-wait clinic and OT
                      slots
                    </span>
                  </li>
                  <li>
                    <FaCircleCheck aria-hidden="true" />
                    <span>
                      <strong>Discharge Pack:</strong> Notes, implant ID,
                      fit-to-fly
                    </span>
                  </li>
                </ul>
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
              <h2
                className="title contentAnim titleAnim"
                id="about-values-title"
              >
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
