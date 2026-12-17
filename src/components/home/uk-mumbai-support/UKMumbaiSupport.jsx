import styles from "./UKMumbaiSupport.module.css";
const supportPoints = [
  "Initial UK consultation support",
  "Medical documentation coordination",
  "Independent specialist review",
  "Travel and Mumbai assistance",
  "Post-treatment documentation",
];

export default function UKMumbaiSupport() {
  return (
    <section className={styles.supportSection}>
      <div className={styles.background}></div>
      <div className={styles.overlay}></div>
      <div className="container">
        <div className={styles.contentWrapper}>

          <div className={styles.leftContent}>
            <span className="section-title" data-intro><span></span>  Care across borders</span>
            <h2 className="title">
              From The UK To Mumbai Support That Travels With You
            </h2>
          </div>

          <div className={styles.rightContent}>
            <div className={styles.supportList}>
              {supportPoints.map((point, index) => (
                <div
                  className={styles.supportItem}
                  key={index}
                >
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}