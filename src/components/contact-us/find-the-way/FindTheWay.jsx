import React from "react";
import styles from "@/src/components/contact-us/way-to-connect/WayToConnect.module.css";
const FindTheWay = () => {
  return (
    <section
      className={`${styles.aboutPageCta}`}
      aria-labelledby="contact-cta-title"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">
            <span className="section-title contentAnim">
              <span></span> AMRRUT MEDI
            </span>
            <h2 className="title contentAnim titleAnim" id="contact-cta-title">
              Your Questions Matter. Let's Find the Way Forward.
            </h2>
            <p className="p-content contentAnim">
              Whether you are ready to explore treatment or simply gathering
              information, we are happy to hear from you.
            </p>
            <p className="contact-tagline contentAnim">
              Nectar of Healing, Restoring Hope.
            </p>
            <div className={`${styles.aboutPageActions} contentAnim`}>
              <a
                href="/#contact-details"
                className={`${styles.aboutPageOutline}`}
              >
                Speak to Our Team
              </a>
              <a href="#enquiry" className="commonBtn">
                Begin Your Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindTheWay;
