import Link from "next/link";
import {
  FaArrowRight,
  FaAward,
  FaBone,
  FaBullseye,
  FaCalendarCheck,
  FaGraduationCap,
  FaHouse,
  FaLanguage,
  FaQuoteLeft,
  FaStethoscope,
  FaUserDoctor,
  FaUserGroup,
} from "react-icons/fa6";
import doctorPhoto from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";
import styles from "@/src/components/specialist/specialist-detail/SpecialistDetail.module.css";

const RELATED_DOCTORS = [
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "/doctor-details",
  },
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "/doctor-details",
  },
  {
    name: "Dr. Saumil Sheth",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    quals: "MBBS, MS, DNB, FRCS, FICO, DOMS, FCPS",
    href: "/doctor-details",
  },
];

export default function SpecialistDetail() {
  return (
    <section
      className={styles.doctorProfileSection}
      aria-label="Doctor profile"
    >
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <article
              className={`${styles.doctorPanel} ${styles.doctorProfileCard}`}
            >
              <div className="row g-4 align-items-start">
                <div className="col-12 col-sm-auto">
                  <div className={`${styles.doctorAvatar} img-zoom`}>
                    <img
                      className="zoom"
                      src={doctorPhoto.src}
                      alt="Portrait of Dr. Dhananjay Parab"
                    />
                  </div>
                </div>
                <div className="col-12 col-sm">
                  <h1 className="title" id="doctor-name">
                    Dr. Dhananjay Parab
                  </h1>
                  <p className={styles.doctorProfileRole}>
                    Orthopaedic &amp; Joint Replacement Surgeon
                  </p>
                  <p className={`p-content ${styles.doctorProfileMeta}`}>
                    Years of Practice: 15+ years
                  </p>
                  <p className={`p-content ${styles.doctorProfileIntro}`}>
                    Dr. Dhananjay Parab is a highly respected Orthopaedic and
                    Joint Replacement Surgeon with over 15 years of clinical
                    experience in managing complex knee and hip conditions.
                  </p>
                  <ul
                    className={styles.treatmentTags}
                    aria-label="Sub Speciality"
                  >
                    <li>Knee Replacement</li>
                    <li>Hip Replacement</li>
                    <li>Revision Joint Surgery</li>
                    <li>Robotic Joint Replacement Surgeon</li>
                  </ul>
                </div>
              </div>
              <div className={styles.doctorProfileFoot}>
                <p className="p-content mb-0">
                  <FaLanguage aria-hidden="true" /> English, Hindi, Marathi,
                  Gujarati
                </p>
                <Link href="/contact-us" className="commonBtn">
                  Book Appointment
                </Link>
              </div>
            </article>

            {/* Tabs */}
            <ul
              className={`nav nav-pills ${styles.doctorTabs}`}
              id="doctor-tabs"
              role="tablist"
            >
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active"
                  id="tab-overview"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-overview"
                  type="button"
                  role="tab"
                  aria-controls="pane-overview"
                  aria-selected="true"
                >
                  Overview
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="tab-expertise"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-expertise"
                  type="button"
                  role="tab"
                  aria-controls="pane-expertise"
                  aria-selected="false"
                >
                  Procedures &amp; Interests
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="tab-training"
                  data-bs-toggle="pill"
                  data-bs-target="#pane-training"
                  type="button"
                  role="tab"
                  aria-controls="pane-training"
                  aria-selected="false"
                >
                  Education &amp; Experience
                </button>
              </li>
            </ul>

            <div className="tab-content">
              {/* Overview */}
              <div
                className="tab-pane fade show active"
                id="pane-overview"
                role="tabpanel"
                aria-labelledby="tab-overview"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-about-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaUserDoctor />
                    </span>
                    <h2 className="div-title" id="doctor-about-title">
                      About
                    </h2>
                  </div>
                  <p className="p-content">
                    Dr. Dhananjay Parab is a highly respected Orthopaedic and
                    Joint Replacement Surgeon with over 15 years of clinical
                    experience in managing complex knee and hip conditions. He
                    has evaluated more than 10,000 patients with joint disorders
                    and has successfully performed over 5,000 joint replacement
                    surgeries. His expertise includes primary, partial, and
                    complex revision joint replacements, including
                    post-infection and trauma-related cases.
                  </p>
                  <p className="p-content mb-0">
                    He focuses on restoring mobility, relieving pain, and
                    improving overall quality of life. His treatment philosophy
                    goes beyond surgery, combining precise diagnosis, careful
                    surgical planning, patient education, and structured
                    rehabilitation. He is known for minimally invasive and
                    advanced robotic joint replacement techniques that reduce
                    surgical trauma, shorten hospital stays, and enable faster
                    recovery. His transparent communication and compassionate
                    care have earned him trust across Mumbai, Navi Mumbai, and
                    Thane.
                  </p>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-mantra-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaQuoteLeft />
                    </span>
                    <h2 className="div-title" id="doctor-mantra-title">
                      His Mantra
                    </h2>
                  </div>
                  <blockquote className={`${styles.doctorQuote} mb-0`}>
                    <p>
                      Restoring movement, dignity, and confidence through
                      precise, ethical, and patient-centered orthopaedic care. D
                      Care You Kneed!!!
                    </p>
                  </blockquote>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-services-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaStethoscope />
                    </span>
                    <h2 className="div-title" id="doctor-services-title">
                      Services Offered
                    </h2>
                  </div>
                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Comprehensive Knee Replacement Care</li>
                        <li>Comprehensive Hip Replacement Care</li>
                        <li>Revision Joint Replacement Services</li>
                        <li>Joint Preservation Procedures</li>
                        <li>Minimally Invasive Joint Surgery</li>
                      </ul>
                    </div>
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Post-Trauma Joint Reconstruction</li>
                        <li>Post-Infection Joint Reconstruction</li>
                        <li>
                          Structured Post-Operative Rehabilitation Guidance
                        </li>
                        <li>Robot Assisted Joint Replacement surgeries</li>
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* Procedures & areas of interest */}
              <div
                className="tab-pane fade"
                id="pane-expertise"
                role="tabpanel"
                aria-labelledby="tab-expertise"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-procedures-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaBone />
                    </span>
                    <h2 className="div-title" id="doctor-procedures-title">
                      Procedures Performed
                    </h2>
                  </div>
                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Primary Total Knee Replacement</li>
                        <li>Partial (Unicondylar) Knee Replacement</li>
                        <li>Revision Knee Replacement</li>
                        <li>Primary Hip Replacement</li>
                      </ul>
                    </div>
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Revision Hip Replacement</li>
                        <li>Hip Fracture Management</li>
                        <li>Complex Joint Reconstruction</li>
                        <li>
                          Robot Assisted Joint Replacement Surgeries (Knee/Hip)
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-interest-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaBullseye />
                    </span>
                    <h2 className="div-title" id="doctor-interest-title">
                      Areas of Interest
                    </h2>
                  </div>
                  <div className="row g-0">
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Knee arthritis and deformities</li>
                        <li>Hip arthritis and hip joint disorders</li>
                        <li>Revision knee and hip replacement</li>
                        <li>Trauma-related joint reconstruction</li>
                      </ul>
                    </div>
                    <div className="col-12 col-md-6">
                      <ul className={styles.doctorList}>
                        <li>Post-infection joint reconstruction</li>
                        <li>Joint preservation procedures</li>
                        <li>Robot Assisted Joint Replacement Surgeries</li>
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* Education & experience */}
              <div
                className="tab-pane fade"
                id="pane-training"
                role="tabpanel"
                aria-labelledby="tab-training"
                tabIndex={0}
              >
                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-education-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaGraduationCap />
                    </span>
                    <h2 className="div-title" id="doctor-education-title">
                      Education and Training
                    </h2>
                  </div>
                  <ol className={styles.doctorTimeline}>
                    <li>
                      <strong>MBBS</strong>
                      <span>Rural Medical College, Loni</span>
                    </li>
                    <li>
                      <strong>Diploma in Orthopaedics (D Ortho)</strong>
                      <span>
                        Karnataka Institute of Medical Sciences (KIMS), Hubli
                      </span>
                    </li>
                    <li>
                      <strong>DNB Orthopaedics</strong>
                      <span>Inlaks &amp; Budhrani Hospital, Pune</span>
                    </li>
                  </ol>
                  <h3 className={`div-sub-title ${styles.doctorPanelSubhead}`}>
                    Advanced Training:
                  </h3>
                  <ul className={styles.doctorList}>
                    <li>
                      Fellowship-level exposure in joint replacement surgery
                    </li>
                    <li>Training in high-volume orthopaedic centers</li>
                    <li>
                      Hands-on experience in complex and revision joint
                      procedures.
                    </li>
                    <li>
                      Hands on Training for Robotic Joint Replacement Surgeries
                      for different Robots.
                    </li>
                  </ul>
                </section>

                <section
                  className={`${styles.doctorPanel} mb-3`}
                  aria-labelledby="doctor-highlights-title"
                >
                  <div className={styles.doctorPanelHead}>
                    <span className={styles.aboutPageIcon} aria-hidden="true">
                      <FaAward />
                    </span>
                    <h2 className="div-title" id="doctor-highlights-title">
                      Clinical Experience &amp; Surgical Highlights
                    </h2>
                  </div>
                  <ul className={styles.doctorList}>
                    <li>15+ years in orthopaedics and joint replacement</li>
                    <li>
                      Evaluated 10,000+ patients with knee and hip disorders
                    </li>
                    <li>Performed 5,000+ joint replacement surgeries</li>
                    <li>
                      High-volume experience in elective and complex revision
                      surgeries
                    </li>
                  </ul>
                  <h3
                    className={`div-sub-title ${styles.doctorPanelSubhead} mt-3`}
                  >
                    Experienced in managing:
                  </h3>
                  <ul className={styles.doctorList}>
                    <li>Advanced arthritis</li>
                    <li>Failed or painful joint replacements</li>
                    <li>Post-infection joint damage</li>
                    <li>Trauma-related joint destruction</li>
                    <li>Severe deformities affecting mobility</li>
                  </ul>
                </section>
              </div>
            </div>

            {/* Enquiry */}
            <form
              className={`${styles.doctorPanel} ${styles.contactForm} ${styles.doctorEnquiry} mb-3`}
              id="enquiry"
              method="post"
              action="#"
              aria-labelledby="doctor-form-title"
            >
              <div className={styles.doctorPanelHead}>
                <span className={styles.aboutPageIcon} aria-hidden="true">
                  <FaCalendarCheck />
                </span>
                <h2 className="div-title" id="doctor-form-title">
                  Book Appointment
                </h2>
              </div>
              <input type="hidden" name="doctor" value="Dr. Dhananjay Parab" />
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="patient-name" className="form-label">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="patient-name"
                    name="full_name"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="patient-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="patient-email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="patient-phone" className="form-label">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="patient-phone"
                    name="phone"
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="patient-country" className="form-label">
                    Country of Residence
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="patient-country"
                    name="country"
                    autoComplete="country-name"
                    required
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="patient-interest" className="form-label">
                    Service
                  </label>
                  <select
                    className="form-select"
                    id="patient-interest"
                    name="interest"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Knee Replacement</option>
                    <option>Hip Replacement</option>
                    <option>Revision Joint Surgery</option>
                    <option>Robotic Joint Replacement Surgeon</option>
                  </select>
                </div>
                <div className="col-12">
                  <label htmlFor="patient-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    className="form-control"
                    id="patient-message"
                    name="message"
                    rows={5}
                  ></textarea>
                </div>
                <div className="col-12">
                  <button type="submit" className="commonBtn">
                    Submit Enquiry
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            <div className={styles.doctorSidebar}>
              <aside
                className={`${styles.doctorPanel} mb-3`}
                aria-labelledby="doctor-more-title"
              >
                <div className={styles.doctorPanelHead}>
                  <span className={styles.aboutPageIcon} aria-hidden="true">
                    <FaUserGroup />
                  </span>
                  <h2 className="div-title" id="doctor-more-title">
                    More Professionals
                  </h2>
                </div>
                {RELATED_DOCTORS.map((doc, i) => (
                  <div className={styles.doctorRelatedCard} key={i}>
                    <div className={styles.doctorSideItem}>
                      <div className={`${styles.doctorSidePhoto} img-zoom`}>
                        <img
                          className="zoom"
                          src={doctorPhoto.src}
                          alt={`Portrait of ${doc.name}`}
                        />
                      </div>
                      <div>
                        <h3 className="div-sub-title">{doc.name}</h3>
                        <p className="small-text mb-0">{doc.role}</p>
                      </div>
                    </div>
                    <p className={`small-text ${styles.doctorSideQuals}`}>
                      {doc.quals}
                    </p>
                    <Link href={doc.href} className={styles.doctorViewLink}>
                      <span>View Details</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </aside>

              {/* <aside className={styles.doctorPanel} aria-labelledby="doctor-glance-title">
                <div className={styles.doctorPanelHead}>
                  <span className={styles.aboutPageIcon} aria-hidden="true"><FaCircleInfo /></span>
                  <h2 className="div-title" id="doctor-glance-title">At a Glance</h2>
                </div>
                <ul className={styles.doctorFacts}>
                  <li><small>Designation</small><strong>Orthopaedic &amp; Joint Replacement Surgeon</strong></li>
                  <li><small>Department</small><strong>Orthopaedics &amp; Joint Replacement</strong></li>
                  <li><small>Sub Specialities</small><strong>Knee Replacement, Hip Replacement, Revision Joint Surgery, Robotic Joint Replacement</strong></li>
                  <li><small>Years of Practice</small><strong>15+ years</strong></li>
                  <li><small>Languages Spoken</small><strong>English, Hindi, Marathi, Gujarati</strong></li>
                  <li><small>Trusted Across</small><strong>Mumbai, Navi Mumbai &amp; Thane</strong></li>
                </ul>
              </aside> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
