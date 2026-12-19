"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  FaBriefcaseMedical,
  FaHouse,
  FaSliders,
  FaUserDoctor,
} from "react-icons/fa6";
import styles from "@/src/components/specialist/Specialist.module.css";
import doctorPhoto from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";

const DOCTORS = [
  {
    name: "Dr. Saumil Sheth",
    country: "India",
    role: "Vitreo Retina, Lasik & Cataract Surgeon",
    education: ["MBBS", "MS", "DNB", "FRCS", "FICO", "DOMS", "FCPS"],
    meta: "Medical Director",
    experience: null,
    intro:
      "Gold medalist ophthalmologist with fellowship training and surgical experience across India, Australia and Italy.",
    treatments: ["Vitreo Retina", "Lasik", "Cataract"],
    img: doctorPhoto.src,
    order: 1,
  },
  {
    name: "Dr. Dhananjay Parab",
    country: "India",
    role: "Orthopaedic & Joint Replacement Surgeon",
    education: ["MBBS", "D Ortho", "DNB"],
    educationLabel: "MBBS, D Ortho, DNB Orthopaedics",
    meta: "15+ years of practice",
    experience: 15,
    intro:
      "Highly respected orthopaedic surgeon with over 15 years of clinical experience in managing complex knee and hip conditions.",
    treatments: [
      "Knee Replacement",
      "Hip Replacement",
      "Revision Joint Surgery",
      "Robotic Joint Replacement",
    ],
    img: doctorPhoto.src,
    order: 2,
  },
  {
    name: "Dr. Dhananjay Parab",
    country: "India",
    role: "Orthopaedic & Joint Replacement Surgeon",
    education: ["MBBS", "D Ortho", "DNB"],
    educationLabel: "MBBS, D Ortho, DNB Orthopaedics",
    meta: "15+ years of practice",
    experience: 15,
    intro:
      "Highly respected orthopaedic surgeon with over 15 years of clinical experience in managing complex knee and hip conditions.",
    treatments: [
      "Knee Replacement",
      "Hip Replacement",
      "Revision Joint Surgery",
      "Robotic Joint Replacement",
    ],
    img: doctorPhoto.src,
    order: 3,
  },
];

const CATEGORIES = [
  {
    id: "cat-ortho",
    title: "Orthopaedics & Joint Replacement",
    open: true,
    items: [
      { id: "t-knee", value: "Knee Replacement" },
      { id: "t-hip", value: "Hip Replacement" },
      { id: "t-revision", value: "Revision Joint Surgery" },
      { id: "t-robotic", value: "Robotic Joint Replacement" },
    ],
  },
  {
    id: "cat-eye",
    title: "Ophthalmology",
    open: false,
    items: [
      { id: "t-retina", value: "Vitreo Retina" },
      { id: "t-lasik", value: "Lasik" },
      { id: "t-cataract", value: "Cataract" },
    ],
  },
];

const EDUCATION_OPTIONS = [
  "MBBS",
  "D Ortho",
  "MS",
  "DNB",
  "FRCS",
  "FICO",
  "DOMS",
  "FCPS",
];

export default function DoctorListing() {
  const scriptReady = useRef(false);

  useEffect(() => {
    if (scriptReady.current) return;
    scriptReady.current = true;

    (function () {
      var list = document.getElementById("doctor-list");
      var cards = Array.prototype.slice.call(
        list.querySelectorAll(".doctor-listing-card"),
      );
      var form = document.getElementById("doctor-filter-form");
      var showSelect = document.getElementById("doctor-show");
      var sortSelect = document.getElementById("doctor-sort");
      var empty = document.getElementById("doctor-empty");
      var pager = document.getElementById("doctor-pager");
      var filters = {
        q: "",
        country: "",
        treatments: [],
        minExp: 0,
        education: "",
      };
      var page = 1;

      function exp(card) {
        var v = card.getAttribute("data-experience");
        return v === "" ? -1 : parseInt(v, 10);
      }

      function matches(card) {
        var name = card.getAttribute("data-name").toLowerCase();
        if (filters.q && name.indexOf(filters.q) === -1) {
          return false;
        }
        if (
          filters.country &&
          card.getAttribute("data-country") !== filters.country
        ) {
          return false;
        }
        if (filters.treatments.length) {
          var own = card.getAttribute("data-treatments").split("|");
          var hit = filters.treatments.some(function (t) {
            return own.indexOf(t) !== -1;
          });
          if (!hit) {
            return false;
          }
        }
        if (filters.minExp && exp(card) < filters.minExp) {
          return false;
        }
        if (
          filters.education &&
          card
            .getAttribute("data-education")
            .split("|")
            .indexOf(filters.education) === -1
        ) {
          return false;
        }
        return true;
      }

      function order(a, b) {
        var mode = sortSelect.value;
        if (mode === "name") {
          return a
            .getAttribute("data-name")
            .localeCompare(b.getAttribute("data-name"));
        }
        if (mode === "experience") {
          return (
            exp(b) - exp(a) ||
            a.getAttribute("data-order") - b.getAttribute("data-order")
          );
        }
        return a.getAttribute("data-order") - b.getAttribute("data-order");
      }

      function render() {
        var perPage = parseInt(showSelect.value, 10);
        var result = cards.filter(matches).sort(order);
        var pages = Math.max(1, Math.ceil(result.length / perPage));
        if (page > pages) {
          page = pages;
        }

        cards.forEach(function (c) {
          c.hidden = true;
        });
        result.forEach(function (c, i) {
          list.appendChild(c);
          c.hidden = !(i >= (page - 1) * perPage && i < page * perPage);
        });

        document.getElementById("doctor-count").textContent = result.length;
        document.getElementById("doctor-count-label").textContent =
          result.length === 1 ? "doctor found" : "doctors found";
        empty.hidden = result.length !== 0;

        pager.innerHTML = "";
        if (pages > 1) {
          for (var p = 1; p <= pages; p++) {
            var li = document.createElement("li");
            var btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = p;
            btn.setAttribute("data-page", p);
            if (p === page) {
              btn.className = "active";
              btn.setAttribute("aria-current", "page");
            }
            li.appendChild(btn);
            pager.appendChild(li);
          }
        }
      }

      function readFilters() {
        filters.q = document
          .getElementById("filter-name")
          .value.trim()
          .toLowerCase();
        filters.country = document.getElementById("filter-country").value;
        filters.minExp =
          parseInt(document.getElementById("filter-experience").value, 10) || 0;
        filters.education = document.getElementById("filter-education").value;
        filters.treatments = Array.prototype.map.call(
          form.querySelectorAll('input[name="treatment"]:checked'),
          function (i) {
            return i.value;
          },
        );
      }

      function closeMobilePanel() {
        var panel = document.getElementById("doctor-filters");
        if (
          window.bootstrap &&
          window.innerWidth < 992 &&
          panel.classList.contains("show")
        ) {
          window.bootstrap.Collapse.getOrCreateInstance(panel).hide();
        }
      }

      function clearAll() {
        form.reset();
        readFilters();
        page = 1;
        render();
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        readFilters();
        page = 1;
        render();
        closeMobilePanel();
      });
      document
        .getElementById("doctor-clear")
        .addEventListener("click", clearAll);
      document
        .getElementById("doctor-empty-clear")
        .addEventListener("click", clearAll);
      showSelect.addEventListener("change", function () {
        page = 1;
        render();
      });
      sortSelect.addEventListener("change", function () {
        page = 1;
        render();
      });
      pager.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-page]");
        if (b) {
          page = parseInt(b.getAttribute("data-page"), 10);
          render();
        }
      });

      render();
    })();
  }, []);

  const visible = DOCTORS;

  return (
    <section
      className={styles.doctorProfileSection}
      aria-labelledby="listing-title"
    >
      <div className="container">
        {/* B. Hero */}
        <div className={styles.doctorListingHero}>
          <span className="section-title">
            <span></span> FIND THE RIGHT SPECIALIST
          </span>
          <h1 className="title" id="listing-title">
            Find the Right Doctor for Your Care
          </h1>
          <p className="p-content">
            Explore our medical specialists and find the right expertise for
            your healthcare needs.
          </p>
        </div>

        {/* C. Toolbar */}
        <div
          className={`${styles.doctorPanel} ${styles.doctorToolbar} ${styles.contactForm}`}
        >
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <p className={`${styles.doctorCount} mb-0`} aria-live="polite">
              <strong id="doctor-count">{DOCTORS.length}</strong>{" "}
              <span id="doctor-count-label">doctors found</span>
            </p>
            <div className="d-flex flex-wrap align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="doctor-show" className="form-label mb-0">
                  Show
                </label>
                <select
                  className="form-select"
                  id="doctor-show"
                  defaultValue="10"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                </select>
              </div>
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="doctor-sort" className="form-label mb-0">
                  Sort by
                </label>
                <select
                  className="form-select"
                  id="doctor-sort"
                  defaultValue="recommended"
                >
                  <option value="recommended">Recommended</option>
                  <option value="name">Name A–Z</option>
                  <option value="experience">Experience</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* D. Filter sidebar */}
          <div className="col-12 col-lg-4 col-xl-3">
            <button
              className={`${styles.doctorOutlineBtn} ${styles.doctorFilterToggle} d-lg-none`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#doctor-filters"
              aria-expanded="false"
              aria-controls="doctor-filters"
            >
              <FaSliders aria-hidden="true" /> Filter Doctors
            </button>

            <div className="collapse d-lg-block" id="doctor-filters">
              <form
                className={`${styles.doctorPanel} ${styles.contactForm}`}
                id="doctor-filter-form"
                aria-label="Filter doctors"
              >
                <header
                  className={`${styles.doctorPanelHead} justify-content-between`}
                >
                  <h2 className="div-title">
                    <FaSliders aria-hidden="true" /> Filter Doctors
                  </h2>
                  <button
                    type="button"
                    className={styles.doctorClear}
                    id="doctor-clear"
                  >
                    Clear All
                  </button>
                </header>

                <div className={`${styles.doctorFilterGroup}`}>
                  <label
                    htmlFor="filter-name"
                    className={styles.doctorFilterLabel}
                  >
                    Search by name
                  </label>
                  <input
                    type="search"
                    className="form-control"
                    id="filter-name"
                    placeholder="Enter doctor name…"
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>

                <div className={`${styles.doctorFilterGroup}`}>
                  <label
                    htmlFor="filter-country"
                    className={styles.doctorFilterLabel}
                  >
                    Country
                  </label>
                  <select
                    className="form-select"
                    id="filter-country"
                    defaultValue=""
                  >
                    <option value="">All countries</option>
                    <option value="India">India</option>
                  </select>
                </div>

                <div className={`${styles.doctorFilterGroup}`}>
                  <h3 className={styles.doctorFilterLabel}>
                    Categories &amp; Treatments
                  </h3>
                  <div
                    className={`accordion ${styles.doctorFilterAccordion}`}
                    id="filter-categories"
                  >
                    {CATEGORIES.map((cat) => (
                      <div className="accordion-item" key={cat.id}>
                        <h4 className="accordion-header">
                          <button
                            className={
                              cat.open
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#${cat.id}`}
                            aria-expanded={cat.open}
                            aria-controls={cat.id}
                          >
                            {cat.title}
                          </button>
                        </h4>
                        <div
                          id={cat.id}
                          className={
                            cat.open
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#filter-categories"
                        >
                          <div className="accordion-body">
                            {cat.items.map((item) => (
                              <div className="form-check" key={item.id}>
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  name="treatment"
                                  value={item.value}
                                  id={item.id}
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor={item.id}
                                >
                                  {item.value}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${styles.doctorFilterGroup}`}>
                  <label
                    htmlFor="filter-experience"
                    className={styles.doctorFilterLabel}
                  >
                    Experience
                  </label>
                  <select
                    className="form-select"
                    id="filter-experience"
                    defaultValue="0"
                  >
                    <option value="0">Any experience</option>
                    <option value="5">5+ years</option>
                    <option value="10">10+ years</option>
                    <option value="15">15+ years</option>
                  </select>
                  <p className={`small-text ${styles.doctorFilterNote}`}>
                    Doctors whose experience is not stated are hidden when a
                    minimum is chosen.
                  </p>
                </div>

                <div className={`${styles.doctorFilterGroup}`}>
                  <label
                    htmlFor="filter-education"
                    className={styles.doctorFilterLabel}
                  >
                    Education
                  </label>
                  <select
                    className="form-select"
                    id="filter-education"
                    defaultValue=""
                  >
                    <option value="">Any education</option>
                    {EDUCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="commonBtn w-100">
                  Apply Filters
                </button>
              </form>
            </div>
          </div>

          {/* E. Doctor cards */}
          <div className="col-12 col-lg-8 col-xl-9">
            <div id="doctor-list">
              {visible.map((doc) => (
                <article
                  className={`${styles.doctorPanel} ${styles.doctorListingCard} doctor-listing-card`}
                  key={`${doc.name}-${doc.order}`}
                  data-name={doc.name}
                  data-country={doc.country}
                  data-treatments={doc.treatments.join("|")}
                  data-experience={doc.experience ?? ""}
                  data-education={doc.education.join("|")}
                  data-order={doc.order}
                >
                  <div className="row g-4 align-items-start">
                    <div className="col-12 col-sm-auto">
                      <div className={`${styles.doctorAvatar} img-zoom`}>
                        <img
                          className="zoom"
                          src={doc.img}
                          alt={`Portrait of ${doc.name}`}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm">
                      <h2 className="div-title">
                        <Link href="/specialists/specialist-detail">{doc.name}</Link>
                      </h2>
                      <p className={styles.doctorProfileRole}>{doc.role}</p>
                      <p className={`p-content ${styles.doctorProfileMeta}`}>
                        {doc.educationLabel || doc.education.join(", ")}
                      </p>
                      <p className={`p-content ${styles.doctorProfileMeta}`}>
                        <FaBriefcaseMedical aria-hidden="true" /> {doc.meta}
                      </p>
                      <p className={`p-content ${styles.doctorProfileIntro}`}>
                        {doc.intro}
                      </p>
                      <ul
                        className={styles.treatmentTags}
                        aria-label="Treatments"
                      >
                        {doc.treatments.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className={`${styles.doctorListingFoot}`}>
                    <Link
                      href="/specialists/specialist-detail"
                      className={styles.doctorOutlineBtn}
                    >
                      View Profile
                    </Link>
                    <Link href="/doctor-details#enquiry" className="commonBtn">
                      Book Appointment
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div
              className={`${styles.doctorPanel} ${styles.doctorEmpty}`}
              id="doctor-empty"
              hidden
            >
              <span className={styles.aboutPageIcon} aria-hidden="true">
                <FaUserDoctor />
              </span>
              <h2 className="div-title">No doctors match your filters</h2>
              <p className="p-content">
                Try a different name, treatment, experience level or education.
              </p>
              <button
                type="button"
                className="commonBtn"
                id="doctor-empty-clear"
              >
                Clear All Filters
              </button>
            </div>

            <nav aria-label="Doctor listing pages">
              <ul className={`${styles.doctorPager}`} id="doctor-pager"></ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
