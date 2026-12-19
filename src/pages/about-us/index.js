import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import AboutMedi from "@/src/components/about-us/about-medi/AboutMedi";
import AboutPurpose from "@/src/components/about-us/about-purpose/AboutPurposr";
import AboutSpecialities from "@/src/components/about-us/about-specialities/AboutSpecialities";
import Clarity from "@/src/components/about-us/clarity/Clarity";
import FounderStory from "@/src/components/about-us/founder-story/FounderStory";
import Layout from "@/src/components/layout/Layout";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb />
      <AboutMedi />
      <FounderStory />
      <AboutPurpose />
      <AboutSpecialities />
      <Clarity />
    </Layout>
  );
};

export default index;
