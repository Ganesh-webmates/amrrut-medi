import { useState } from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import styles from "./ContactEnquiry.module.css";
import IntlTelInput from "@intl-tel-input/react";
import "intl-tel-input/styles";
import contactImage from "@/src/assets/images/contact-doctor.png";
export default function ContactEnquiry() {
  const [formData, setFormData] = useState({
  name: "",
  phone: "",
  countryCode: "gb",
  interest: "",
  email: "",
  message: "",
  consent: true,
});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your form API or backend here.
    console.log("Enquiry submitted:", formData);
  };

  return (
    <section className={styles.enquirySection} id="contact">
      <div className="container-fluid">
        <div className={styles.enquiryCard}>

          {/* LEFT FORM CONTENT */}
          <div className={styles.formContent}>
          <span className="section-title" data-intro><span></span>  Here when you need clarity</span>
          
            <h2 className="title">
              Your Journey To Specialist Care Starts Here.
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
              <div className="col-lg-6">
                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    className={styles.formControl}
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <select
                    name="interest"
                    className={styles.formControl}
                    value={formData.interest}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Area of Interest
                    </option>
                    <option value="Trauma & Orthopaedics">
                      Trauma & Orthopaedics
                    </option>
                    <option value="Ophthalmology">
                      Ophthalmology
                    </option>
                    <option value="Implant Dentistry">
                      Implant Dentistry
                    </option>
                    <option value="Other Specialities">
                      Other Specialities
                    </option>
                  </select>
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    className={styles.formControl}
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>
              <div className="col-lg-6">
                <div className="mb-3">
                <div className={styles.phoneField}>
                  <IntlTelInput
                    initialCountry="gb"
                    separateDialCode={true}
                    countrySearch={true}
                    countryOrder={["gb", "in", "us", "ca", "au"]}
                    loadUtils={() => import("intl-tel-input/utils")}
                    onChangeNumber={(number) => {
                      setFormData((prev) => ({
                        ...prev,
                        phone: number,
                      }));
                    }}
                    onChangeCountry={(country) => {
                      setFormData((prev) => ({
                        ...prev,
                        countryCode: country,
                      }));
                    }}
                    inputProps={{
                      name: "phone",
                      placeholder: "Mobile Number",
                      required: true,
                      autoComplete: "tel",
                    }}
                  />
                </div>

                </div>
                <div className="mb-3">
                  <textarea
                    name="message"
                    className={`${styles.formControl} ${styles.messageField}`}
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                  ></textarea>
                </div>

              </div>
                
              </div>

              {/* CONSENT */}
              <label className={styles.consentLabel}>
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />
                <span>
                  I agree to be contacted by the Amrrut Medi team regarding
                  my enquiry.
                </span>
              </label>

              {/* BUTTONS */}
              <div className={styles.buttonGroup}>
                <button type="submit" className="commonBtn">
                  Explore Our Specialities
                  <FaArrowRight aria-hidden="true" />
                </button>

                <a href="#contact-details" className={styles.secondaryBtn}>
                  Contact Our Team
                </a>
              </div>
            </form>
          </div>

          {/* RIGHT DOCTOR IMAGE */}
          <div className={styles.doctorPanel}>
            <div className={styles.doctorBackground}></div>
            <Image
              src={contactImage}
              alt="Amrrut Medi Doctor"
              className={styles.doctorImage}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
