
import React from "react";
import {
  FaShieldAlt,
  FaPlane,
  FaUserMd,
} from "react-icons/fa";

import styles from "./SupportServices.module.css";

const supportServices = [
  {
    id: 1,
    icon: FaShieldAlt,
    title: "UK-to-Mumbai Consultation Support",
  },
  {
    id: 2,
    icon: FaPlane,
    title: "Personal Travel Assistance",
  },
  {
    id: 3,
    icon: FaUserMd,
    title: "Dedicated Medical Care Support",
  },
];

const SupportServices = () => {
  return (
    <section className={styles.supportSection}>
      <div className="container">
        <div className="grid d-flex justify-content-between supportGrid">

          {supportServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                className={`${styles.supportItem} supportItem`}
                key={service.id}
              >
                <div className={`${styles.supportIcon} supportIcon`}>
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="div-text">
                  {service.title}
                </h3>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default SupportServices;
