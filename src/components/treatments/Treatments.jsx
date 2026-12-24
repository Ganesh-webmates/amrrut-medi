"use client";

import Link from "next/link";
import { FaBone, FaEye, FaTooth } from "react-icons/fa6";
import styles from "@/src/components/treatments/Treatments.module.css";
import kneeImage from "@/src/assets/images/specialities/Knee-Replacement-main.jpg";
import eyeImage from "@/src/assets/images/specialities/ophthalmology.jpg";
import dentalImage from "@/src/assets/images/specialities/implant-dentistry.jpg";
import { useGetTreatmentsQuery } from "@/src/redux/api/treatmentApi";

const TREATMENTS = [
  {
    slug: "knee-replacement",
    image: kneeImage.src,
    Icon: FaBone,
    title: "Knee Replacement",
    text: "Single and bilateral knee replacement, specialist assessment and treatment coordination for knee, joint and mobility concerns.",
    tags: ["Single knee", "Bilateral knee", "Specialist assessment"],
  },
  {
    slug: "eye-care",
    image: eyeImage.src,
    Icon: FaEye,
    title: "Eye Care",
    text: "Cataract treatment, vision correction, comprehensive eye evaluations and other suitable specialist eye treatments.",
    tags: ["Cataract", "Vision correction", "Eye evaluation"],
  },
  {
    slug: "dental-care",
    image: dentalImage.src,
    Icon: FaTooth,
    title: "Advanced Dental Care",
    text: "Dental consultations, implant planning, restorative dentistry and other suitable dental treatments.",
    tags: ["Implants", "Restorative care", "Consultations"],
  },
];

export default function Treatments() {
  const { data: treatments, isLoading, isError } = useGetTreatmentsQuery();

  const apiTreatments = treatments?.data || [];

  const treatmentList = apiTreatments.map((item) => {
    const staticTreatment = TREATMENTS.find(
      (treatment) => treatment.slug === item.slug,
    );

    return {
      ...staticTreatment,
      ...item,
      image: item.image_url || staticTreatment?.image,
      title: item.name,
      text: item.short_description || staticTreatment?.text,
      tags:
        item.subcategories?.map((sub) => sub.name) ||
        staticTreatment?.tags ||
        [],
      Icon: staticTreatment?.Icon || FaBone,
    };
  });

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
            {isLoading ? (
              <p>Loading treatments...</p>
            ) : isError ? (
              <p>Unable to load treatments.</p>
            ) : (
              treatmentList.map(
                ({ id, slug, image, Icon, title, text, tags }) => (
                  <div className="col-12 col-md-6 col-lg-4" key={id}>
                    <article className={`${styles.treatmentCard}`}>
                      <div className={`${styles.treatmentCardMedia} img-zoom`}>
                        <img className="zoom" src={image} alt={title} />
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
                          {tags.map((tag, index) => (
                            <li key={index}>{tag}</li>
                          ))}
                        </ul>

                        <Link href={`/treatment/${slug}`} className="commonBtn">
                          View Treatment Details
                        </Link>
                      </div>
                    </article>
                  </div>
                ),
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
