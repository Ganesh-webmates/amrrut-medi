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

const partners = [
  {
    icon: <FaEarthEurope size={21} />,
    title: "Amrrut Med Pvt Ltd",
    subtitle: "(UK & Ground)",
    cardClass: "",
    points: [
      { label: "UK Outreach:", text: "Home visits and scan collection" },
      { label: "Travel & Visas:", text: "Visa guidance, flights, hotels" },
      { label: "Mumbai Escort:", text: "Dedicated English-speaking companion" },
      { label: "UK Follow-Up:", text: "Post-return GP and physio care" },
    ],
  },
  {
    icon: <FaUserDoctor size={21} />,
    title: "Mumbai Clinical Partners",
    subtitle: "(Clinical Care)",
    cardClass: styles.isClinical,
    points: [
      { label: "48-Hour Review:", text: "Video consult and visa letter" },
      { label: "Fixed Quotes:", text: "Transparent all-inclusive pricing" },
      { label: "VIP Scheduling:", text: "Zero-wait clinic and OT slots" },
      { label: "Discharge Pack:", text: "Notes, implant ID, fit-to-fly" },
    ],
  },
];

const missions = [
  {
    icon: <FaBullseye size={21} />,
    label: "OUR MISSION",
    labelClass: "section-title contentAnim",
    title: (
      <>
        Making Specialist <span>Healthcare More Accessible.</span>
      </>
    ),
    text: "To make specialised healthcare more accessible to UK patients by connecting them with appropriate medical expertise in Mumbai and providing thoughtful assistance throughout their treatment journey.",
    textClass: "p-content mb-0 contentAnim",
    cardClass: "",
  },
  {
    icon: <FaEye size={21} />,
    label: "OUR VISION",
    labelClass: "section-title",
    title: "A Trusted Bridge to Specialist Healthcare.",
    text: "To build a trusted bridge between patients and specialist healthcare, where geographical distance does not become a barrier to exploring suitable treatment opportunities.",
    textClass: "p-content mb-0",
    cardClass: styles.isDark,
  },
];

const values = [
  {
    icon: <FaUserCheck size={21} />,
    title: "Patient First",
    text: "Every decision begins with understanding the patient's needs, concerns and expectations.",
  },
  {
    icon: <FaShieldHalved size={21} />,
    title: "Trust & Transparency",
    text: "We believe in clear communication and helping patients make informed healthcare decisions.",
  },
  {
    icon: <FaHandHoldingHeart size={21} />,
    title: "Personal Attention",
    text: "We recognise that every medical journey is different and deserves individual consideration.",
  },
  {
    icon: <FaHeart size={21} />,
    title: "Care & Commitment",
    text: "We are committed to providing organised, thoughtful assistance at every stage of the journey.",
  },
  {
    icon: <FaLink size={21} />,
    title: "Meaningful Connections",
    text: "We bring patients and medical professionals together to help make specialised healthcare more accessible.",
  },
];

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
            {partners.map((partner) => (
              <div className="col-12 col-lg-6" key={partner.title}>
                <article
                  className={`${styles.aboutPageCard} ${styles.aboutPagePartnerCard} ${partner.cardClass}`}
                >
                  <span
                    className={`${styles.aboutPageIcon}`}
                    aria-hidden="true"
                  >
                    {partner.icon}
                  </span>
                  <h3 className="div-title">
                    {partner.title} <span>{partner.subtitle}</span>
                  </h3>
                  <ul className={`${styles.aboutPagePartnerList}`}>
                    {partner.points.map((point) => (
                      <li key={point.label}>
                        <FaCircleCheck aria-hidden="true" />
                        <span>
                          <strong>{point.label}</strong> {point.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.aboutPageMission}`}
        aria-label="Our mission and vision"
      >
        <div className="container">
          <div className="row g-4">
            {missions.map((mission) => (
              <div className="col-12 col-lg-6 contentAnim" key={mission.label}>
                <article
                  className={`${styles.aboutPageCard} ${styles.aboutPageMissionCard} ${mission.cardClass}`}
                >
                  <span
                    className={`${styles.aboutPageMissionMark}`}
                    aria-hidden="true"
                  >
                    {mission.icon}
                  </span>
                  <span className={mission.labelClass}>
                    <span></span> {mission.label}
                  </span>
                  <h2 className="div-title">{mission.title}</h2>
                  <p className={mission.textClass}>{mission.text}</p>
                </article>
              </div>
            ))}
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
            {values.map((value) => (
              <div
                className="col-12 col-md-6 col-lg-4 contentAnim"
                key={value.title}
              >
                <article
                  className={`${styles.aboutPageCard} ${styles.aboutPageValueCard}`}
                >
                  <span
                    className={`${styles.aboutPageIcon}`}
                    aria-hidden="true"
                  >
                    {value.icon}
                  </span>
                  <h3 className="div-title">{value.title}</h3>
                  <p className="p-content">{value.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSpecialities;
