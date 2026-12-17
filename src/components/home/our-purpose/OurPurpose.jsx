import React, { useEffect, useRef } from "react";
import {
  FaUsers,
  FaConciergeBell,
  FaFileInvoice,
  FaReceipt,
} from "react-icons/fa";
import styles from "./OurPurpose.module.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OurPurpose = () => {
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contentAnim", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={bannerRef} className={styles.purposeSection} id="our-purpose">
      <div className="container">
        {/* SECTION HEADING */}
        <div className={styles.purposeHeader}>
          <span className="section-title contentAnim">
            <span></span>Our Purpose
          </span>
          <h2 className="title contentAnim">
            More Than A Connection,
            <br />
            <span className="contentAnim">A Complete Support System</span>
          </h2>
        </div>

        {/* PURPOSE CARDS */}
        <div className="row g-0">
          {/* ITEM 1 */}
          <div className="col-lg-4 col-md-4 col-12">
            <div className={styles.purposeCard}>
              <div className={styles.purposeIcon}>
                <FaUsers aria-hidden="true" />
              </div>

              <h3 className="contentAnim">
                Patient Outreach &amp; Pre-Screening
              </h3>

              <p className="contentAnim">
                We connect UK patients with relevant medical specialists through
                direct outreach, initial discussions and pre-screening
                coordination.
              </p>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="col-lg-4 col-md-4 col-12">
            <div className={styles.purposeCard}>
              <div className={styles.purposeIcon}>
                <FaConciergeBell aria-hidden="true" />
              </div>

              <h3 className="contentAnim">Non-Clinical Concierge</h3>

              <p className="contentAnim">
                From visa guidance and flight arrangements to accommodation,
                recovery stays and personal escorts, we help organise the
                practical details of your journey.
              </p>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="col-lg-4 col-md-4 col-12">
            <div className={styles.purposeCard}>
              <div className={styles.purposeIcon}>
                <FaReceipt aria-hidden="true" className="icon-size" />
              </div>

              <h3 className="contentAnim">Direct Hospital Billing</h3>

              <p className="contentAnim">
                Hospital invoices are settled directly with the respective
                medical facilities, helping maintain clarity around
                treatment-related payments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPurpose;
