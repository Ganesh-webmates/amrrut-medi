"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { FaBriefcaseMedical, FaSliders, FaUserDoctor } from "react-icons/fa6";
import styles from "@/src/components/specialist/Specialist.module.css";
import doctorPhoto from "@/src/assets/images/doctors/dr-dhananjay-parab.jpg";
import { useGetDoctorsQuery } from "@/src/redux/api/doctorApi";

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

  const { data: doctors, isLoading, isError } = useGetDoctorsQuery();

  const doctorsData = useMemo(
    () => doctors?.data?.filter((doc) => doc?.is_active) || [],
    [doctors?.data],
  );

  useEffect(() => {
    if (isLoading || scriptReady.current) return;

    const list = document.getElementById("doctor-list");
    const form = document.getElementById("doctor-filter-form");
    const showSelect = document.getElementById("doctor-show");
    const sortSelect = document.getElementById("doctor-sort");
    const empty = document.getElementById("doctor-empty");
    const pager = document.getElementById("doctor-pager");
    const count = document.getElementById("doctor-count");
    const countLabel = document.getElementById("doctor-count-label");
    const clearButton = document.getElementById("doctor-clear");
    const emptyClearButton = document.getElementById("doctor-empty-clear");

    if (
      !list ||
      !form ||
      !showSelect ||
      !sortSelect ||
      !empty ||
      !pager ||
      !count ||
      !countLabel
    ) {
      return;
    }

    scriptReady.current = true;

    const cards = Array.from(list.querySelectorAll(".doctor-listing-card"));

    let filters = {
      q: "",
      country: "",
      treatments: [],
      minExp: 0,
      education: "",
    };

    let page = 1;

    function exp(card) {
      const value = card.getAttribute("data-experience");
      return value === "" ? -1 : parseInt(value, 10);
    }

    function matches(card) {
      const name = card.getAttribute("data-name")?.toLowerCase() || "";

      if (filters.q && !name.includes(filters.q)) {
        return false;
      }

      if (
        filters.country &&
        card.getAttribute("data-country") !== filters.country
      ) {
        return false;
      }

      if (filters.treatments.length) {
        const own = (card.getAttribute("data-treatments") || "").split("|");

        const hit = filters.treatments.some((treatment) =>
          own.includes(treatment),
        );

        if (!hit) return false;
      }

      if (filters.minExp && exp(card) < filters.minExp) {
        return false;
      }

      if (
        filters.education &&
        (card.getAttribute("data-education") || "")
          .split("|")
          .indexOf(filters.education) === -1
      ) {
        return false;
      }

      return true;
    }

    function order(a, b) {
      const mode = sortSelect.value;

      if (mode === "name") {
        return (a.getAttribute("data-name") || "").localeCompare(
          b.getAttribute("data-name") || "",
        );
      }

      if (mode === "experience") {
        return (
          exp(b) - exp(a) ||
          Number(a.getAttribute("data-order")) -
            Number(b.getAttribute("data-order"))
        );
      }

      return (
        Number(a.getAttribute("data-order")) -
        Number(b.getAttribute("data-order"))
      );
    }

    function render() {
      const perPage = parseInt(showSelect.value, 10);
      const result = cards.filter(matches).sort(order);
      const pages = Math.max(1, Math.ceil(result.length / perPage));

      if (page > pages) {
        page = pages;
      }

      cards.forEach((card) => {
        card.hidden = true;
      });

      result.forEach((card, index) => {
        list.appendChild(card);

        card.hidden = !(
          index >= (page - 1) * perPage && index < page * perPage
        );
      });

      count.textContent = result.length;
      countLabel.textContent =
        result.length === 1 ? "doctor found" : "doctors found";

      empty.hidden = result.length !== 0;

      pager.innerHTML = "";

      if (pages > 1) {
        for (let p = 1; p <= pages; p++) {
          const li = document.createElement("li");
          const btn = document.createElement("button");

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
      filters.q =
        document.getElementById("filter-name")?.value.trim().toLowerCase() ||
        "";

      filters.country = document.getElementById("filter-country")?.value || "";

      filters.minExp =
        parseInt(document.getElementById("filter-experience")?.value, 10) || 0;

      filters.education =
        document.getElementById("filter-education")?.value || "";

      filters.treatments = Array.from(
        form.querySelectorAll('input[name="treatment"]:checked'),
      ).map((input) => input.value);
    }

    function closeMobilePanel() {
      const panel = document.getElementById("doctor-filters");

      if (
        window.bootstrap &&
        window.innerWidth < 992 &&
        panel?.classList.contains("show")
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

    function handleSubmit(event) {
      event.preventDefault();
      readFilters();
      page = 1;
      render();
      closeMobilePanel();
    }

    function handleShowChange() {
      page = 1;
      render();
    }

    function handleSortChange() {
      page = 1;
      render();
    }

    function handlePagerClick(event) {
      const button = event.target.closest("button[data-page]");

      if (button) {
        page = parseInt(button.getAttribute("data-page"), 10);
        render();
      }
    }

    form.addEventListener("submit", handleSubmit);
    clearButton?.addEventListener("click", clearAll);
    emptyClearButton?.addEventListener("click", clearAll);
    showSelect.addEventListener("change", handleShowChange);
    sortSelect.addEventListener("change", handleSortChange);
    pager.addEventListener("click", handlePagerClick);

    readFilters();
    render();

    return () => {
      form.removeEventListener("submit", handleSubmit);
      clearButton?.removeEventListener("click", clearAll);
      emptyClearButton?.removeEventListener("click", clearAll);
      showSelect.removeEventListener("change", handleShowChange);
      sortSelect.removeEventListener("change", handleSortChange);
      pager.removeEventListener("click", handlePagerClick);

      scriptReady.current = false;
    };
  }, [isLoading, doctorsData]);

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
              <strong id="doctor-count">{doctorsData?.length || 0}</strong>{" "}
              <span id="doctor-count-label">
                {doctorsData?.length === 1 ? "doctor found" : "doctors found"}
              </span>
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

                <div className={styles.doctorFilterGroup}>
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

                <div className={styles.doctorFilterGroup}>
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

                <div className={styles.doctorFilterGroup}>
                  <h3 className={styles.doctorFilterLabel}>
                    Categories &amp; Treatments
                  </h3>

                  <div
                    className={`accordion ${styles.doctorFilterAccordion}`}
                    id="filter-categories"
                  >
                    {CATEGORIES?.map((cat) => (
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
                            data-bs-target={`#${cat?.id}`}
                            aria-expanded={cat?.open}
                            aria-controls={cat?.id}
                          >
                            {cat?.title}
                          </button>
                        </h4>

                        <div
                          id={cat?.id}
                          className={
                            cat?.open
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#filter-categories"
                        >
                          <div className="accordion-body">
                            {cat?.items?.map((item) => (
                              <div className="form-check" key={item?.id}>
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  name="treatment"
                                  value={item?.value}
                                  id={item?.id}
                                />

                                <label
                                  className="form-check-label"
                                  htmlFor={item?.id}
                                >
                                  {item?.value}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.doctorFilterGroup}>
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

                <div className={styles.doctorFilterGroup}>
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

                    {EDUCATION_OPTIONS?.map((opt) => (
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
            {isLoading ? (
              <div className="text-center py-5">Loading doctors...</div>
            ) : isError ? (
              <div className="text-center py-5">
                Unable to load doctors. Please try again.
              </div>
            ) : (
              <div id="doctor-list">
                {doctorsData?.map((doc, index) => {
                  const experience = doc?.heading_4?.match(/\d+/)?.[0] || "";

                  return (
                    <article
                      className={`${styles.doctorPanel} ${styles.doctorListingCard} doctor-listing-card`}
                      key={doc?.id || index}
                      data-name={doc?.title || ""}
                      data-country="India"
                      data-treatments={doc?.tags?.join("|") || ""}
                      data-experience={experience}
                      data-education=""
                      data-order={index + 1}
                    >
                      <div className="row g-4 align-items-start">
                        <div className="col-12 col-sm-auto">
                          <div className={`${styles.doctorAvatar} img-zoom`}>
                            <img
                              className="zoom"
                              src={doc?.image_url || doctorPhoto.src}
                              alt={`Portrait of ${doc?.title || "Doctor"}`}
                            />
                          </div>
                        </div>

                        <div className="col-12 col-sm">
                          <h2 className="div-title">
                            <Link href={`/specialists/${doc?.slug || ""}`}>
                              {doc?.title}
                            </Link>
                          </h2>

                          {doc?.subtitle && (
                            <p className={styles.doctorProfileRole}>
                              {doc?.subtitle}
                            </p>
                          )}

                          {doc?.designation && (
                            <p
                              className={`p-content ${styles.doctorProfileMeta}`}
                            >
                              {doc?.designation}
                            </p>
                          )}

                          {doc?.languages && (
                            <p
                              className={`p-content ${styles.doctorProfileMeta}`}
                            >
                              Languages: {doc?.languages}
                            </p>
                          )}

                          {doc?.heading_4 && (
                            <p
                              className={`p-content ${styles.doctorProfileMeta}`}
                            >
                              <FaBriefcaseMedical aria-hidden="true" />{" "}
                              {doc?.heading_4}
                            </p>
                          )}

                          {doc?.short_description && (
                            <p
                              className={`p-content ${styles.doctorProfileIntro}`}
                            >
                              {doc?.short_description}
                            </p>
                          )}

                          {doc?.tags?.length > 0 && (
                            <ul
                              className={styles.treatmentTags}
                              aria-label="Treatments"
                            >
                              {doc?.tags?.map((tag, tagIndex) => (
                                <li key={`${tag}-${tagIndex}`}>{tag}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className={styles.doctorListingFoot}>
                        <Link
                          href={`/specialists/${doc?.slug || ""}`}
                          className={styles.doctorOutlineBtn}
                        >
                          View Profile
                        </Link>

                        <Link
                          href={`/doctor-details/${doc?.slug || ""}#book-appointment-form`}
                          className="commonBtn"
                        >
                          Book Appointment
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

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
              <ul className={styles.doctorPager} id="doctor-pager"></ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
