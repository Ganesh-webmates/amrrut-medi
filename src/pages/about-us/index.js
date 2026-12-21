import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import AboutMedi from "@/src/components/about-us/about-medi/AboutMedi";
import AboutPurpose from "@/src/components/about-us/about-purpose/AboutPurposr";
import AboutSpecialities from "@/src/components/about-us/about-specialities/AboutSpecialities";
import CtaSection from "@/src/common-components/cta-section/CtaSection";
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
      <CtaSection
        id="about-cta-title"
        eyebrow="HERE WHEN YOU NEED CLARITY"
        title="Your Healthcare Journey Deserves the Right Support."
        description={[
          "Choosing medical treatment abroad is an important decision. With AMRRUT MEDI, you have a dedicated assistance team to help coordinate your journey from the UK to Mumbai.",
          "Let's take the next step towards exploring the right specialist care for you.",
        ]}
        actions={[{ label: "Speak to Our Team", href: "/contact-us" }]}
      />
    </Layout>
  );
};

export default index;
