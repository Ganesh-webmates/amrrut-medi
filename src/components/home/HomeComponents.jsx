import React from "react";
import Layout from "../layout/Layout";
import Banner from "./banner/Banner";
import SupportServices from "./support-services/SupportServices";
import PatientCare from "./patient-care/PatientCare";
import OurPurpose from "./our-purpose/OurPurpose";
import MedicalSpecialities from "./medical-specialities/MedicalSpecialities";
import ClinicalPanel from "./clinical-panel/ClinicalPanel";
import UKPatientAcquisition from "./uk-patient-acquisition/UKPatientAcquisition";
import PatientJourney from "./patient-journey/PatientJourney";
import UKMumbaiSupport from "./uk-mumbai-support/UKMumbaiSupport";
import FAQ from "./faq/FAQ";
import ContactEnquiry from "./contact-enquiry/ContactEnquiry";



const HomeComponents = () => {
  return (
    <Layout>
      <Banner />
      <SupportServices />
      <PatientCare />
      <OurPurpose />
       <MedicalSpecialities />
       <ClinicalPanel />
       <UKPatientAcquisition />
       <PatientJourney />
       <UKMumbaiSupport />
       <FAQ />
       <ContactEnquiry />
    </Layout>
  );
};

export default HomeComponents;