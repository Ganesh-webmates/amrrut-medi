
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import styles from "./Banner.module.css";

const Banner = () => {
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bannerContent", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      className={`${styles.heroSection} sitePadding`}
    >
      {/* Background Video */}
      <video
        className={styles.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/videos/hero-poster.jpg"
        onError={(e) => console.error("Video error:", e.currentTarget.error)}
      >
        <source
          src="/images/videos/hero-banner.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className={styles.heroOverlay}></div>

      {/* Content */}
      <div className="container">
        <div className={styles.heroContent}>

          <span className="bannerContent">
            AMRRUT MEDI ASSISTANCE
          </span>

          <h1 className="main-title bannerContent">
            Better health begins
            <br />
            with the right care.
          </h1>

          <p className="bannerContent">
            Expert medical care in Mumbai, thoughtfully connected
            with personalised support in the UK. From finding the
            right specialist to returning home, every detail of your
            journey matters.
          </p>

          <div className="bannerContent">
            <div className={styles.heroButtons}>
              <Link href="#treatment" className="commonBtn">
                Explore treatments
              </Link>

              <Link href="#contact" className={styles.secondaryBtn}>
                Talk to Us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;
