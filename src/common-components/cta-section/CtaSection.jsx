import React from "react";
import Link from "next/link";
import styles from "./CtaSection.module.css";

const CtaSection = ({
  id = "cta-title",
  eyebrow,
  title,
  description,
  tagline,
  actions = [],
  animate = true,
  className = "",
}) => {
  const anim = animate ? " contentAnim" : "";
  const paragraphs = Array.isArray(description)
    ? description
    : description
      ? [description]
      : [];

  return (
    <section
      className={`${styles.ctaSection} ${className}`.trim()}
      aria-labelledby={id}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">
            {eyebrow && (
              <span className={`section-title${anim}`}>
                <span></span> {eyebrow}
              </span>
            )}
            <h2
              className={`title${anim}${animate ? " titleAnim" : ""}`}
              id={id}
            >
              {title}
            </h2>
            {paragraphs.map((text, i) => (
              <p className={`p-content${anim}`} key={i}>
                {text}
              </p>
            ))}
            {tagline && <p className={`contact-tagline${anim}`}>{tagline}</p>}
            {actions.length > 0 && (
              <div className={`${styles.ctaActions}${anim}`}>
                {actions.map(({ label, href, variant = "outline" }) => (
                  <Link
                    key={`${href}-${label}`}
                    href={href}
                    className={
                      variant === "primary" ? "commonBtn" : styles.ctaOutline
                    }
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
