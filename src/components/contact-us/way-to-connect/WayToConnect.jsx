import React from "react";
import styles from "@/src/components/contact-us/way-to-connect/WayToConnect.module.css";
import { FaArrowRight, FaEnvelope, FaPlaneDeparture } from "react-icons/fa";
import { MdCall } from "react-icons/md";

const WayToConnect = () => {
  return (
    <section
      className={`${styles.contactPageSection}`}
      aria-labelledby="contact-ways-title"
    >
      <div className="container">
        <div className="row justify-content-center mb-50">
          <div className="col-12 col-lg-8 text-center mb-5">
            <span className="section-title contentAnim">
              <span></span> THREE WAYS TO CONNECT
            </span>
            <h2 className="title contentAnim titleAnim" id="contact-ways-title">
              Choose What Works Best for You.
            </h2>
          </div>
        </div>
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4 contentAnim">
            <article className={`${styles.aboutPageCard} contact-way-card`}>
              <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                <MdCall />
              </span>
              <h3 className="div-title">Speak to Our Team</h3>
              <p className="p-content">
                Speak with our team about your treatment requirements, available
                specialist options and journey-planning questions.
              </p>
              <a href="tel:9876543210" className={`${styles.contactWayLink}`}>
                Speak to Our Team <FaArrowRight />
              </a>
            </article>
          </div>
          <div className="col-12 col-md-6 col-lg-4 contentAnim">
            <article className={`${styles.aboutPageCard} contact-way-card`}>
              <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                <FaEnvelope />
              </span>
              <h3 className="div-title">Send Us a Message</h3>
              <p className="p-content">
                Share your questions or requirements through our enquiry form.
                Our team will get back to you to discuss the next steps.
              </p>
              <a
                href="mailto:info@amrrutmedi.com"
                className={`${styles.contactWayLink}`}
              >
                Send a Message <FaArrowRight />
              </a>
            </article>
          </div>
          <div className="col-12 col-md-6 col-lg-4 contentAnim">
            <article className={`${styles.aboutPageCard} contact-way-card`}>
              <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                <FaPlaneDeparture />
              </span>
              <h3 className="div-title">Plan Your Journey</h3>
              <p className="p-content">
                Planning to travel from the UK to Mumbai for treatment? Connect
                with us for guidance on coordinating consultations and travel.
              </p>
              <a href="#enquiry" className={`${styles.contactWayLink}`}>
                Plan Your Journey <FaArrowRight />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WayToConnect;
