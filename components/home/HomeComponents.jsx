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
    </Layout>
  );
};

export default HomeComponents;