import Link from "next/link";
import { FaBone, FaEye, FaTooth } from "react-icons/fa6";
import styles from '@/src/components/treatments/Treatments.module.css'
import kneeImage from "@/src/assets/images/specialities/Knee-Replacement-main.jpg";
import eyeImage from "@/src/assets/images/specialities/ophthalmology.jpg";
import dentalImage from "@/src/assets/images/specialities/implant-dentistry.jpg";

const TREATMENTS = [
  {
    number: "01",
    image: kneeImage,
    alt: "Orthopaedic surgeon reviewing an X-ray with a patient",
    Icon: FaBone,
    title: "Knee Replacement",
    text: "Single and bilateral knee replacement, specialist assessment and treatment coordination for knee, joint and mobility concerns.",
    tags: ["Single knee", "Bilateral knee", "Specialist assessment"],
  },
  {
    number: "02",
    image: eyeImage,
    alt: "Ophthalmologist examining a patient's eyes",
    Icon: FaEye,
    title: "Eye Care",
    text: "Cataract treatment, vision correction, comprehensive eye evaluations and other suitable specialist eye treatments.",
    tags: ["Cataract", "Vision correction", "Eye evaluation"],
  },
  {
    number: "03",
    image: dentalImage,
    alt: "Dentist treating a smiling patient",
    Icon: FaTooth,
    title: "Advanced Dental Care",
    text: "Dental consultations, implant planning, restorative dentistry and other suitable dental treatments.",
    tags: ["Implants", "Restorative care", "Consultations"],
  },
];

export default function Treatments() {
  return (
    <>
      <section
        className={`${styles.treatmentSection}`}
        id="treatments-list"
        aria-labelledby="treatments-list-title"
      >
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-lg-8 text-center">
              <span className="section-title">
                <span></span> OUR THREE SPECIALITIES
              </span>
              <h2 className="title" id="treatments-list-title">
                Your Health Deserves <span>Specialised Attention.</span>
              </h2>
              <p className="p-content">
                Choose a speciality to see what we can help with and how our
                team supports you from the first enquiry to the return journey.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {TREATMENTS.map(
              ({ number, image, alt, Icon, title, text, tags }) => (
                <div className="col-12 col-md-6 col-lg-4" key={number}>
                  <article className={`${styles.treatmentCard}`}>
                    <div className={`${styles.treatmentCardMedia} img-zoom`}>
                      <img className="zoom" src={image.src} alt={alt} />
                      <span
                        className={`${styles.treatmentCardNumber}`}
                        aria-hidden="true"
                      >
                        {number}
                      </span>
                    </div>
                    <div className={`${styles.treatmentCardBody}`}>
                      <span
                        className={`${styles.aboutPageIcon} ${styles.treatmentCardIcon}`}
                        aria-hidden="true"
                      >
                        <Icon />
                      </span>
                      <h3 className="div-title">{title}</h3>
                      <p className="p-content">{text}</p>
                      <ul
                        className={`${styles.treatmentTags}`}
                        aria-label="Areas covered"
                      >
                        {tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <Link href="/treatment-details" className="commonBtn">
                        View Treatment Details
                      </Link>
                    </div>
                  </article>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section
        className={`${styles.aboutPageCta} pb-5`}
        aria-labelledby="treatments-cta-title"
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 text-center">
              <span className="section-title">
                <span></span> NOT SURE WHERE TO BEGIN?
              </span>
              <h2 className="title" id="treatments-cta-title">
                Let&apos;s Find the Right Speciality for You.
              </h2>
              <p className="p-content">
                Tell us what you are looking for, and our team will help you
                understand the available options and the next steps.
              </p>
              <div className={`${styles.aboutPageActions}`}>
                <Link
                  href="/contact-us"
                  className={`${styles.aboutPageOutline}`}
                >
                  Speak to Our Team
                </Link>
                <Link href="/contact-us#enquiry" className="commonBtn">
                  Start Your Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
