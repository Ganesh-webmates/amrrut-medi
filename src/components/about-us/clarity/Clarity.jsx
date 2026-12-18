import React from "react";
import styles from "@/src/components/about-us/about-medi/AboutMedi.module.css";

const Clarity = () => {
  return (
    <section className={`${styles.aboutPageCta}`} aria-labelledby="about-cta-title">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">
            <span className="section-title contentAnim">
              <span></span> HERE WHEN YOU NEED CLARITY
            </span>
            <h2 className="title contentAnim titleAnim" id="about-cta-title">
              Your Healthcare Journey Deserves the Right Support.
            </h2>
            <p className="p-content contentAnim">
              Choosing medical treatment abroad is an important decision. With
              AMRRUT MEDI, you have a dedicated assistance team to help
              coordinate your journey from the UK to Mumbai.
            </p>
            <p className="p-content contentAnim">
              Let's take the next step towards exploring the right specialist
              care for you.
            </p>
            <div className="about-page-actions">
              <a href="/#contact-details" className={`${styles.aboutPageOutline} contentAnim`}>
                Speak to Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clarity;
