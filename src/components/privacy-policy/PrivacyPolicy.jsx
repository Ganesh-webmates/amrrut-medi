import React from "react";
import styles from "@/src/components/terms-of-use/TermsOfUse.module.css";

const sections = [
  {
    title: "1. Acceptance of Terms",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    title: "2. Use of Services",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    title: "3. User Responsibilities",
    text: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.",
  },
  {
    title: "4. Medical Disclaimer",
    text: "Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat. Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus.",
  },
  {
    title: "5. Privacy and Data",
    text: "Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus. Nam bibendum quam in neque. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere.",
  },
  {
    title: "6. Changes to These Terms",
    text: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.",
  },
  {
    title: "7. Contact Us",
    text: "Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.",
  },
];

const PrivacyPolicy = () => {
  return (
    <section className={styles.termsSection}>
      <div className="container">
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
          odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla
          quis sem at nibh elementum imperdiet.
        </p>

        {sections.map((section) => (
          <div key={section.title} className={styles.block}>
            <h2>{section.title}</h2>
            <p className={styles.text}>{section.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PrivacyPolicy;
