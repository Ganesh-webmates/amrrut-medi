import React from "react";
import styles from "@/src/components/contact-us/way-to-connect/WayToConnect.module.css";
import { FaCheck } from "react-icons/fa";

const EnquiryForm = () => {
  return (
    <section
      className={`${styles.contactPageSection} ${styles.isTinted}`}
      id="enquiry"
      aria-labelledby="contact-form-title"
    >
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-5">
            <aside
              className={`${styles.aboutPageWhoHeading}`}
              aria-labelledby="contact-why-title"
            >
              <span className="section-title whoAnim">
                <span></span> WHY START WITH AMRRUT MEDI?
              </span>
              <h2 className="title whoAnim" id="contact-why-title">
                Support from the First Enquiry to the Return Journey.
              </h2>
              <ul className={`${styles.contactList} whoAnim`}>
                <li>
                  <FaCheck />
                  <span>
                    Focused access to three specialist healthcare areas.
                  </span>
                </li>
                <li>
                  <FaCheck />
                  <span>Connections with the Mumbai clinical panel.</span>
                </li>
                <li>
                  <FaCheck />
                  <span>Personal assistance for UK patients.</span>
                </li>
                <li>
                  <FaCheck />
                  <span>
                    Coordinated support throughout the medical travel journey.
                  </span>
                </li>
                <li>
                  <FaCheck />
                  <span>
                    Clear communication from initial enquiry to return journey.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
          <div className="col-12 col-lg-7">
            <form
              className={`${styles.aboutPageWhoContent} ${styles.contactForm}`}
              method="post"
              action="#"
              aria-labelledby="contact-form-title"
            >
              <span className="section-title align-self-start whoAnim">
                <span></span> SEND US YOUR ENQUIRY
              </span>
              <h2 className="div-title whoAnim" id="contact-form-title">
                Tell Us How We Can Help.
              </h2>
              <p className="p-content whoAnim">
                Share a few details about your requirements, and our team will
                get in touch to discuss the next steps.
              </p>

              <div className="row g-3 whoAnim">
                <div className="col-12 col-md-6">
                  <label for="full-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="full-name"
                    name="full_name"
                    autocomplete="name"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label for="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    autocomplete="email"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label for="phone" className="form-label">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    autocomplete="tel"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label for="country" className="form-label">
                    Country of Residence
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="country"
                    name="country"
                    autocomplete="country-name"
                    required
                  />
                </div>
                <div className="col-12">
                  <label for="treatment" className="form-label">
                    Treatment of Interest
                  </label>
                  <select
                    className="form-select"
                    id="treatment"
                    name="treatment"
                    required
                  >
                    <option value="" selected disabled>
                      Select a treatment
                    </option>
                    <option>Orthopaedics – Knee Replacement</option>
                    <option>Ophthalmology – Eye Care</option>
                    <option>Dentistry – Advanced Dental Care</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div className="col-12">
                  <label for="message" className="form-label">
                    Your Message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="commonBtn">
                    Send My Enquiry
                  </button>
                </div>
              </div>
              <p className="small-text contact-form-note whoAnim">
                Your enquiry will help us understand your requirements and guide
                you towards the appropriate next steps.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
