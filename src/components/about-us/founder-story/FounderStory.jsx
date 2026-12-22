import { FaBone, FaEye, FaQuoteLeft, FaTooth } from "react-icons/fa6";
import styles from '@/src/components/about-us/founder-story/FounderStory.module.css'

const FOUNDER_DOCTORS = [
  {
    Icon: FaTooth,
    label: "Dental Care",
    name: "Dr. Namrata Shah",
    text: "When I experienced significant dental issues myself, I chose to travel to Mumbai to be treated by Dr. Namrata Shah. Over the past two decades, she has cared for my entire family—including my father, mother, and sister—consistently delivering exceptional clinical precision and personal comfort.",
  },
  {
    Icon: FaBone,
    label: "Orthopaedic & Joint Care",
    name: "Dr. Dhananjay Parab",
    text: "For years, my father suffered from severe, chronic knee pain that no medication could relieve. Under the expert care of Dr. Dhananjay Parab, he underwent bilateral knee replacement surgery. Today—more than two years later—he is completely pain-free, walks comfortably, and enjoys an active life playing with my nephews at my sister’s home in Buckinghamshire.",
  },
  {
    Icon: FaEye,
    label: "Ophthalmology & Vision Care",
    name: "Dr. Saumil Seth",
    text: "Our experience in eye care follows the same standard of excellence. I personally travelled to Mumbai for LASIK surgery under Dr. Saumil Seth, and he has also performed my father’s cataract surgery, as well as treated my sister and nephew. At every stage, his care, compassion, and professionalism have exceeded our expectations.",
  },
];

const COUNTRIES = [
  "United Kingdom",
  "Middle East",
  "Kenya",
  "Oman",
  "Bangladesh",
  "United States",
];

export default function FounderStory() {
  return (
    <section
      className={`${styles.aboutPageFounder}`}
      aria-labelledby="about-founder-title"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9 text-center mb-5">
            <span className="section-title">
              <span></span> FOUNDER&apos;S STORY
            </span>
            <h2 className="title" id="about-founder-title">
              How Amrrut Medi Assistance <span>Became a Reality.</span>
            </h2>
          </div>
        </div>
        <div className="row g-4 g-lg-5 align-items-stretch">
          <div className="col-12 col-lg-4">
            <aside
              className={`${styles.aboutPageFounderCard}`}
              aria-label="Founder"
            >
              <span
                className={`${styles.aboutPageMissionMark}`}
                aria-hidden="true"
              >
                <FaQuoteLeft />
              </span>
              <p className={`${styles.aboutPageFounderQuote}`}>
                “The Nectar of Healing, Restoring Hope”
              </p>
              <div className={`${styles.aboutPageFounderPerson}`}>
                <span
                  className={`${styles.aboutPageFounderAvatar}`}
                  aria-hidden="true"
                >
                  AA
                </span>
                <div>
                  <strong>Anooj Awasthi</strong>
                  <small>Founder &amp; CEO, Amrrut Medi Assistance</small>
                </div>
              </div>
            </aside>
          </div>
          <div className="col-12 col-lg-8">
            <div className={`${styles.aboutPageFounderBlock}`}>
              <h3 className="div-sub-title">
                The Inspiration: Bridging a Critical Gap
              </h3>
              <p className="p-content">
                As a resident of London, I witnessed firsthand the frustration
                and daily suffering caused by extended NHS waiting lists. Too
                many people are left enduring debilitating pain and uncertainty
                while waiting months or even years—for essential medical care.
                Seeing this widening gap between patients in urgent need and
                timely, world-class treatment inspired a clear mission: to
                bridge that divide. That vision became Amrrut Medi
                Assistance—guided by our promise, “The Nectar of Healing,
                Restoring Hope.”
              </p>
            </div>
            <div className={`${styles.aboutPageFounderBlock}`}>
              <h3 className="div-sub-title">
                Built on Personal Experience, Not Just Theory
              </h3>
              <p className="p-content">
                True trust in healthcare cannot be built on directories or
                brochures alone; it must be earned through real outcomes. Every
                specialist on the Amrrut Medi Assistance clinical panel is a
                doctor whom my own family and I have personally trusted, relied
                upon, and been treated by for more than 20 years.
              </p>
            </div>
            {FOUNDER_DOCTORS.map(({ Icon, label, name, text }) => (
              <article
                className={`${styles.aboutPageCard} ${styles.aboutPageFounderDoctor}`}
                key={name}
              >
                <span className={`${styles.aboutPageIcon}`} aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <small>{label}</small>
                  <h4 className="div-sub-title">{name}</h4>
                  <p className="p-content">{text}</p>
                </div>
              </article>
            ))}
            <div className={`${styles.aboutPageFounderBlock}`}>
              <h3 className="div-sub-title">
                From Family Trust to Community Service
              </h3>
              <p className="p-content">
                I firmly believe that you should only recommend what you have
                personally experienced and completely trust. Because my family
                and I have seen the life-changing results of these specialists
                firsthand, I felt a deep responsibility to extend that same
                access, peace of mind, and standard of care to the wider UK
                community.
              </p>
              <p className="p-content">
                Amrrut Medi Assistance was founded to transform what can often
                feel like an overwhelming cross-border medical journey into one
                that is seamless, stress-free, transparent, and deeply
                trustworthy—helping patients reclaim their health, mobility, and
                quality of life without the prolonged wait.
              </p>
            </div>
            <div className={`${styles.aboutPageFounderBlock}`}>
              <h3 className="div-sub-title">
                Serving Patients Around the World
              </h3>
              <p className="p-content">
                Based in London and focused on the UK, Amrrut Medi Assistance
                also welcomes patients from other countries.
              </p>
              <ul
                className={`${styles.aboutPageCountries}`}
                aria-label="Countries we serve"
              >
                {COUNTRIES.map((country) => (
                  <li key={country}>{country}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
