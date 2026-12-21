import { useState } from "react";
import styles from "./FAQ.module.css";
import { GoArrowRight, GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import Link from "next/link";

const categories = [
  "All",
  "Our Role & Support",
  "Costs & Billing",
  "Records & Privacy",
  "Travel & Returning Home",
];

const faqData = [
  {
    id: 1,
    category: "Our Role & Support",
    question:
      "What does Amrrut Med LLP do, and are you a hospital or UK clinic?",
    answer:
      "Amrrut Medi helps UK patients connect with experienced medical specialists and partner hospitals in Mumbai. We coordinate the patient journey and provide guidance and practical support. We are not a hospital or a UK clinic.",
  },
  {
    id: 2,
    category: "Our Role & Support",
    question: "How do you support patients and families from the UK?",
    answer:
      "We help coordinate initial consultations, medical records, specialist reviews, travel arrangements, hospital appointments and communication throughout the treatment journey.",
  },
  {
    id: 3,
    category: "Our Role & Support",
    question: "How are partner hospitals and specialists in India selected?",
    answer:
      "We help patients explore suitable specialists and hospital options based on their medical requirements, relevant expertise and available treatment facilities. Patients can review the options before making their own decisions.",
  },
  {
    id: 4,
    category: "Costs & Billing",
    question: "How much does treatment in Mumbai cost?",
    answer:
      "Treatment costs depend on the medical condition, specialist assessment, hospital and recommended treatment plan. Where available, we help coordinate estimates from the relevant medical providers.",
  },
  {
    id: 5,
    category: "Costs & Billing",
    question: "Who handles hospital payments and treatment bills?",
    answer:
      "Hospital and treatment payments are handled according to the arrangements made with the respective medical providers. We help clarify the coordination process and relevant billing information.",
  },
  {
    id: 6,
    category: "Records & Privacy",
    question: "How do I share my medical reports and records?",
    answer:
      "You can share your relevant medical reports and records through the agreed secure communication process. Our team helps coordinate the information needed for specialist review.",
  },
  {
    id: 7,
    category: "Records & Privacy",
    question: "How is my personal and medical information protected?",
    answer:
      "Your information should be shared and handled through appropriate processes and only with relevant parties involved in coordinating your care, subject to applicable privacy requirements.",
  },
  {
    id: 8,
    category: "Travel & Returning Home",
    question: "Can you help arrange travel and accommodation in Mumbai?",
    answer:
      "We can assist with coordinating travel-related arrangements, airport transfers, accommodation guidance and local support based on your requirements.",
  },
  {
    id: 9,
    category: "Travel & Returning Home",
    question: "What support is available when I return to the UK?",
    answer:
      "We help coordinate relevant discharge documentation, treatment records and follow-up communication so you can share the information with your healthcare providers in the UK.",
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(null);

  const filteredFAQs =
    activeCategory === "All"
      ? faqData.slice(0, 5)
      : faqData.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenId(null);
  };

  const handleAccordion = (id) => {
    setOpenId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className={styles.faqSection} id="faq">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-12">
            <div className={styles.faqLeft}>
              <span className="section-title" data-intro>
                <span></span> Here when you need clarity
              </span>
              <h2 className="title">
                Questions Before
                <span>You Begin?</span>
              </h2>
            </div>
          </div>

          <div className="col-lg-8 col-md-12">
            <div className={styles.faqRight}>
              {/* CATEGORY TABS */}
              <div className={styles.categoryWrapper}>
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`${styles.categoryBtn} ${
                      activeCategory === category ? styles.activeCategory : ""
                    }`}
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* FAQ ACCORDION */}
              <div className={styles.faqList}>
                {filteredFAQs.map((item) => {
                  const isOpen = openId === item.id;

                  return (
                    <div
                      className={`${styles.faqItem} ${
                        isOpen ? styles.open : ""
                      }`}
                      key={item.id}
                    >
                      <button
                        type="button"
                        className={styles.faqQuestion}
                        onClick={() => handleAccordion(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${item.id}`}
                      >
                        <span>{item.question}</span>

                        <span className={styles.faqIcon}>
                          {isOpen ? (
                            <FiMinus aria-hidden="true" />
                          ) : (
                            <GoPlus aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <div
                        id={`faq-answer-${item.id}`}
                        className={styles.answerWrapper}
                        hidden={!isOpen}
                      >
                        <p className={styles.faqAnswer}>{item.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* VIEW ALL FAQ */}
              <Link href="/faq" className={styles.viewAllBtn}>
                View All FAQ
                <GoArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
