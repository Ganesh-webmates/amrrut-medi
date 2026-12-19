import { useState } from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import styles from "./ContactEnquiry.module.css";
import contactImage from "@/src/assets/images/contact-doctor.png";

// Keep countries outside the component
const countries = [
  { code: "IN", dialCode: "+91", flag: "https://flagcdn.com/w40/in.png" },
  { code: "GB", dialCode: "+44", flag: "https://flagcdn.com/w40/gb.png" },
  { code: "US", dialCode: "+1", flag: "https://flagcdn.com/w40/us.png" },
  { code: "CA", dialCode: "+1", flag: "https://flagcdn.com/w40/ca.png" },
  { code: "AU", dialCode: "+61", flag: "https://flagcdn.com/w40/au.png" },
  { code: "AE", dialCode: "+971", flag: "https://flagcdn.com/w40/ae.png" },
  { code: "SG", dialCode: "+65", flag: "https://flagcdn.com/w40/sg.png" },
  { code: "MY", dialCode: "+60", flag: "https://flagcdn.com/w40/my.png" },
  { code: "DE", dialCode: "+49", flag: "https://flagcdn.com/w40/de.png" },
  { code: "FR", dialCode: "+33", flag: "https://flagcdn.com/w40/fr.png" },
];

export default function ContactEnquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    countryCode: "+91",
    interest: "",
    email: "",
    message: "",
    consent: true,
  });

  const [selectedCountry, setSelectedCountry] = useState("IN");

  const currentCountry = countries.find(
    (country) => country.code === selectedCountry,
  );

  const handleCountryChange = (e) => {
    const country = countries.find((c) => c.code === e.target.value);

    setSelectedCountry(e.target.value);

    setFormData((prev) => ({
      ...prev,
      countryCode: country.dialCode,
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Enquiry submitted:", formData);
  };

  return (
    <section className={styles.enquirySection} id="contact">
      <div className="container-fluid">
        <div className={styles.enquiryCard}>
          {/* LEFT FORM CONTENT */}
          <div className={styles.formContent}>
            <span className="section-title" data-intro>
              <span></span> Here when you need clarity
            </span>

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
                      <option value="Ophthalmology">Ophthalmology</option>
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
                      <div className={styles.countryCode}>
                        <select
                          value={selectedCountry}
                          onChange={handleCountryChange}
                          aria-label="Select country"
                        >
                          {countries.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.dialCode}
                            </option>
                          ))}
                        </select>

                        <img
                          src={currentCountry.flag}
                          alt=""
                          className={styles.countryFlag}
                        />

                        <span>{currentCountry.dialCode}</span>
                      </div>

                      <input
                        type="tel"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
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
                  I agree to be contacted by the Amrrut Medi team regarding my
                  enquiry.
                </span>
              </label>

              {/* BUTTONS */}
              <div className={styles.buttonGroup}>
                <button type="submit" className="commonBtn">
                  Contact Our Team
                  {/* <FaArrowRight aria-hidden="true" /> */}
                </button>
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
