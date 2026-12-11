
import React from "react";
import { FaShieldAlt, FaPlane, FaUserMd,} from "react-icons/fa";
import styles from "./SupportServices.module.css";

const SupportServices = () => {
  return (
    <section className={styles.supportSection}>
      <div className="container">
        <div className="row align-items-center">

          {/* ITEM 1 */}
          <div className="col-lg-4 col-md-4 col-12 d-flex justify-content-lg-start justify-content-md-start">
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaShieldAlt aria-hidden="true" />
              </div>
              <h3 className="div-text">
                UK-to-Mumbai Consultation Support
              </h3>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="col-lg-4 col-md-4 col-12 d-flex justify-content-lg-center justify-content-md-center">
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaPlane aria-hidden="true" />
              </div>
              <h3>
                Personal Travel Assistance
              </h3>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="col-lg-4 col-md-4 col-12 d-flex justify-content-lg-end justify-content-md-end">
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaUserMd aria-hidden="true" />
              </div>
              <h3>
                Personal Travel Assistance
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SupportServices;
