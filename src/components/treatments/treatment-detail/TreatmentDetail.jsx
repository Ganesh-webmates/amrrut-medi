"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "@/src/components/treatments/Treatments.module.css";
import popupStyles from "@/src/components/custom-popup/CustomPopup.module.css";
import CustomPopup from "@/src/components/custom-popup/CustomPopup";import { EnquiryFormContent } from "@/src/components/contact-us/enquiry-form/EnquiryForm";
import heroBanner from "@/src/assets/images/bg/treatment-banner.jpg";
import kneeOverviewImage from "@/src/assets/images/specialities/Knee-Replacement.jpg";
import {
  FaArrowRight,
  FaBone,
  FaEnvelope,
  FaEye,
  FaHandHoldingHeart,
  FaPhone,
  FaPhoneAlt,
  FaPlaneDeparture,
  FaTooth,
} from "react-icons/fa";
import { FaHouseCircleCheck, FaListCheck } from "react-icons/fa6";

export const treatments = [
  {
    slug: "knee-replacement",
    title: "Knee Replacement",
    menuTitle: "Knee Replacement",
    intro:
      "Specialist assessment, treatment coordination and personal assistance for single and bilateral knee replacement, with access to the Mumbai clinical panel.",
    covers: "Single & bilateral knee replacement",
    heroImage: heroBanner.src,
    overviewImage: kneeOverviewImage.src,
    imageAlt: "Orthopaedic surgeon reviewing an X-ray with a patient",
    overview: [
      "AMRRUT MEDI helps patients from the UK access specialist consultations and treatment coordination for knee conditions, joint pain and mobility concerns, from joint assessments through to advanced surgery.",
      "Every patient's circumstances are different. Our team stays with you from the first enquiry to the return journey, so you can make informed decisions with clear communication and personal attention.",
    ],
    services: [
      {
        icon: <FaBone />,
        title: "Single Knee Replacement",
        text: "Specialist assessment and treatment coordination for one affected knee.",
      },
      {
        icon: <FaBone />,
        title: "Bilateral Knee Replacement",
        text: "Guidance and coordination where both knees need to be considered.",
      },
      {
        icon: <FaBone />,
        title: "Joint & Mobility Assessment",
        text: "Access to specialists who can review joint pain and mobility concerns.",
      },
      {
        icon: <FaBone />,
        title: "Treatment Coordination",
        text: "Organised planning of consultations, treatment and next steps.",
      },
    ],
  },
  {
    slug: "eye-care",
    title: "Eye Care",
    menuTitle: "Ophthalmology – Eye Care",
    intro:
      "Specialist assessment, treatment coordination and personal assistance for eye conditions and vision concerns, with access to the Mumbai clinical panel.",
    covers: "Eye conditions and vision concerns",
    heroImage: heroBanner.src,
    overviewImage: heroBanner.src,
    imageAlt: "Eye Care",
    overview: [
      "AMRRUT MEDI helps patients from the UK access specialist consultations and treatment coordination for eye conditions and vision concerns.",
      "Every patient's circumstances are different. Our team stays with you from the first enquiry to the return journey, so you can make informed decisions with clear communication and personal attention.",
    ],
    services: [
      {
        icon: <FaEye />,
        title: "Eye Assessment",
        text: "Access to specialists who can review your eyes and vision.",
      },
      {
        icon: <FaEye />,
        title: "Cataract Care",
        text: "Specialist assessment and coordination for cataract concerns.",
      },
      {
        icon: <FaEye />,
        title: "Vision Concerns",
        text: "Guidance on the next steps for changes in your sight.",
      },
      {
        icon: <FaEye />,
        title: "Treatment Coordination",
        text: "Organised planning of consultations, treatment and next steps.",
      },
    ],
  },
  {
    slug: "dental-care",
    title: "Advanced Dental Care",
    menuTitle: "Dentistry – Advanced Dental Care",
    intro:
      "Specialist assessment, treatment coordination and personal assistance for dental and oral health concerns, with access to the Mumbai clinical panel.",
    covers: "Dental and oral health concerns",
    heroImage: heroBanner.src,
    overviewImage: heroBanner.src,
    imageAlt: "Advanced Dental Care",
    overview: [
      "AMRRUT MEDI helps patients from the UK access specialist consultations and treatment coordination for dental and oral health concerns.",
      "Every patient's circumstances are different. Our team stays with you from the first enquiry to the return journey, so you can make informed decisions with clear communication and personal attention.",
    ],
    services: [
      {
        icon: <FaTooth />,
        title: "Dental Assessment",
        text: "Access to specialists who can review your teeth and gums.",
      },
      {
        icon: <FaTooth />,
        title: "Dental Implants",
        text: "Specialist assessment and coordination for missing teeth.",
      },
      {
        icon: <FaTooth />,
        title: "Restorative Dentistry",
        text: "Guidance on repairing damaged or worn teeth.",
      },
      {
        icon: <FaTooth />,
        title: "Treatment Coordination",
        text: "Organised planning of consultations, treatment and next steps.",
      },
    ],
  },
];

const commonFacts = [
  {
    icon: <FaPlaneDeparture />,
    label: "Travel support",
    value: "UK to Mumbai coordination",
  },
  {
    icon: <FaHandHoldingHeart />,
    label: "Assistance",
    value: "Personal, one-to-one",
  },
  {
    icon: <FaHouseCircleCheck />,
    label: "Aftercare",
    value: "Return journey & next steps",
  },
];

const journeySteps = [
  {
    title: "Initial Enquiry",
    text: "Tell us what you are looking for and our team will explain the options and next steps.",
  },
  {
    title: "Specialist Review",
    text: "Your details are shared with the Mumbai clinical panel so a suitable specialist can advise.",
  },
  {
    title: "Travel Coordination",
    text: "We help organise arrival arrangements and the key stages of travelling from the UK.",
  },
  {
    title: "Treatment & Care",
    text: "Personal assistance and clear communication while your treatment is coordinated.",
  },
  {
    title: "Return & Next Steps",
    text: "Support with your return journey and the next steps in your care.",
  },
];

const contacts = [
  { icon: <FaPhoneAlt />, label: "+44 7721 881487", href: "tel:+447721881487" },
  {
    icon: <FaEnvelope />,
    label: "info@amrrutmed.com",
    href: "mailto:info@amrrutmed.com",
  },
];

// Matches the option labels in the enquiry form's "Treatment of Interest" select
const enquiryTreatmentOptions = {
  "knee-replacement": "Orthopaedics – Knee Replacement",
  "eye-care": "Ophthalmology – Eye Care",
  "dental-care": "Dentistry – Advanced Dental Care",
};

export function findTreatment(slug) {
  return treatments.find((treatment) => treatment.slug === slug);
}

function SectionTitle({ children }) {
  return (
    <span className="section-title">
      <span></span> {children}
    </span>
  );
}

export default function TreatmentDetail({ slug }) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const treatment = findTreatment(slug);
  if (!treatment) return null;

  const facts = [
    { icon: <FaListCheck />, label: "Covers", value: treatment.covers },
    ...commonFacts,
  ];

  const otherTreatments = treatments.filter((item) => item.slug !== slug);

  return (
    <div className={`${styles.treatmentPage}`}>
      <section
        className={`${styles.treatmentHero} position-relative`}
        aria-labelledby="treatment-title"
      >
        <div className="banner-media img-zoom">
          <img
            className="zoom"
            id="treatment-hero-image"
            src={treatment.heroImage}
            alt={treatment.imageAlt}
          />
        </div>
        <div className={`${styles.treatmentHeroContent} container`}>
          <div className="row">
            <div className="col-12 col-lg-8">
              <SectionTitle>TREATMENT DETAILS</SectionTitle>
              <h1 className="title" id="treatment-title">
                {treatment.title}
              </h1>
              <p>{treatment.intro}</p>
              <div className={`${styles.treatmentActions}`}>
                <Link href="/contact-us#enquiry" className="commonBtn">
                  Book a Consultation
                </Link>
                <Link
                  href="/treatment"
                  className={`${styles.aboutPageOutline} text-white`}
                >
                  All Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.treatmentFacts}`}
        aria-label="Treatment at a glance"
      >
        <div className="container">
          <div className={`${styles.treatmentFactsCard}`}>
            <div className="row g-3">
              {facts.map((fact) => (
                <div className="col-6 col-lg-3" key={fact.label}>
                  <div className={`${styles.treatmentFact}`}>
                    <span
                      className={`${styles.aboutPageIcon}`}
                      aria-hidden="true"
                    >
                      {fact.icon}
                    </span>
                    <div>
                      <small>{fact.label}</small>
                      <strong>{fact.value}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.treatmentSection}`}
        aria-label="Treatment information"
      >
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-8">
              {/* Overview */}
              <div
                className={`${styles.treatmentBlock}`}
                aria-labelledby="treatment-overview-title"
              >
                <SectionTitle>OVERVIEW</SectionTitle>
                <h2 className="title" id="treatment-overview-title">
                  Specialist Care, Clearly Coordinated.
                </h2>
                <div
                  className={`${styles.aboutPageMedia} about-page-media img-zoom`}
                >
                  <img
                    className="zoom"
                    id="treatment-overview-image"
                    src={treatment.overviewImage}
                    alt={treatment.imageAlt}
                  />
                </div>
                {treatment.overview.map((paragraph) => (
                  <p className="p-content" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div
                className={`${styles.treatmentBlock}`}
                aria-labelledby="treatment-help-title"
              >
                <SectionTitle>WHAT WE CAN HELP WITH</SectionTitle>
                <h2 className="title" id="treatment-help-title">
                  Treatments &amp; Services.
                </h2>
                <div className="row g-4" id="treatment-help-list">
                  {treatment.services.map((service) => (
                    <div className="col-12 col-md-6" key={service.title}>
                      <article
                        className={`${styles.aboutPageSpecialityCard} about-page-card about-page-speciality-card`}
                      >
                        <span
                          className={`${styles.aboutPageIcon}`}
                          aria-hidden="true"
                        >
                          {service.icon}
                        </span>
                        <h3 className="div-title">{service.title}</h3>
                        <p className="p-content">{service.text}</p>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`${styles.treatmentBlock}`}
                aria-labelledby="treatment-journey-title"
              >
                <SectionTitle>YOUR JOURNEY</SectionTitle>
                <h2 className="title" id="treatment-journey-title">
                  From Enquiry to Return Journey.
                </h2>
                <ol className={`${styles.treatmentSteps}`}>
                  {journeySteps.map((step) => (
                    <li key={step.title}>
                      <h3 className="div-sub-title">{step.title}</h3>
                      <p className="p-content">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <aside
                className={`${styles.treatmentAside}`}
                aria-labelledby="treatment-aside-title"
              >
                <SectionTitle>NEED GUIDANCE?</SectionTitle>
                <h2 className="div-title" id="treatment-aside-title">
                  Speak to Our Team.
                </h2>
                <p className="p-content">
                  Share a few details and we will guide you through the next
                  steps.
                </p>
                <ul className={`${styles.treatmentAsideContact}`}>
                  {contacts.map((contact) => (
                    <li key={contact.href}>
                      <a href={contact.href}>
                        {contact.icon}
                        <span>{contact.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="commonBtn"
                  aria-haspopup="dialog"
                  onClick={() => setIsEnquiryOpen(true)}
                >
                  Send My Enquiry
                </button>

                <h3 className={`${styles.treatmentAsideHeading}`}>
                  Other Treatments
                </h3>
                <ul className={`${styles.treatmentAsideLinks}`}>
                  {otherTreatments.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/treatment/${item.slug}`}>
                        <span>{item.menuTitle}</span>
                        <FaArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CustomPopup
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        wide
      >
        <EnquiryFormContent
          className={popupStyles.enquiryForm}
          defaultTreatment={enquiryTreatmentOptions[treatment.slug]}
        />
      </CustomPopup>
    </div>
  );
}
