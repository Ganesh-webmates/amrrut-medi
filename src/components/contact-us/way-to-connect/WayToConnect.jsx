import React from "react";
import styles from "@/src/components/contact-us/way-to-connect/WayToConnect.module.css";
import { FaArrowRight, FaEnvelope, FaPlaneDeparture } from "react-icons/fa";
import { MdCall } from "react-icons/md";
import Link from "next/link";

const contactWays = [
  {
    icon: <MdCall />,
    title: "Speak to Our Team",
    text: "Speak with our team about your treatment requirements, available specialist options and journey-planning questions.",
    href: "tel:9876543210",
    linkText: "Speak to Our Team",
  },
  {
    icon: <FaEnvelope />,
    title: "Send Us a Message",
    text: "Share your questions or requirements through our enquiry form. Our team will get back to you to discuss the next steps.",
    href: "mailto:info@amrrutmedi.com",
    linkText: "Send a Message",
  },
  {
    icon: <FaPlaneDeparture />,
    title: "Plan Your Journey",
    text: "Planning to travel from the UK to Mumbai for treatment? Connect with us for guidance on coordinating consultations and travel.",
    href: "/contact-us",
    linkText: "Plan Your Journey",
  },
];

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
          {contactWays.map((way) => (
            <div
              className="col-12 col-md-6 col-lg-4 contentAnim"
              key={way.title}
            >
              <article className={`${styles.aboutPageCard} contact-way-card`}>
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  {way.icon}
                </span>
                <h3 className="div-title">{way.title}</h3>
                <p className="p-content">{way.text}</p>
                <Link href={way.href} className={`${styles.contactWayLink}`}>
                  {way.linkText} <FaArrowRight />
                </Link>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WayToConnect;
