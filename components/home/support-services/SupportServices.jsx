
import React from "react";
import { FaShieldAlt, FaPlane, FaUserMd,} from "react-icons/fa";
import styles from "./SupportServices.module.css";

const SupportServices = () => {
  return (
    <section className={styles.supportSection}>
      <div className="container">
        <div className="grid d-flex justify-content-between supportGrid">

          {/* ITEM 1 */}
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaShieldAlt aria-hidden="true" />
              </div>
              <h3 className="div-text">
                UK-to-Mumbai Consultation Support
              </h3>
            </div>

          {/* ITEM 2 */}
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaPlane aria-hidden="true" />
              </div>
              <h3 className="div-text">
                Personal Travel Assistance
              </h3>
            </div>

          {/* ITEM 3 */}
            <div className={`${styles.supportItem} supportItem`}>
              <div className={`${styles.supportIcon} supportIcon`}>
                <FaUserMd aria-hidden="true" />
              </div>
              <h3 className="div-text">
                Personal Travel Assistance
              </h3>
            </div>

        </div>
      </div>
    </section>
  );
};

export default SupportServices;
