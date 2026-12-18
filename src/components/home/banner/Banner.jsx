import React from "react";
import Link from "next/link";
import styles from "./Banner.module.css";

//deploying stage branch

const Banner = () => {
  return (
    <section
      className={`${styles.heroSection} sitePadding`}
    >
     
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
          src="/videos/hero-banner1.mp4"
          type="video/mp4"
        />
      </video>

      <div className={styles.heroOverlay}></div>

      <div className="container">
        <div className={styles.heroContent}>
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
