import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import CtaSection from "@/src/common-components/cta-section/CtaSection";
import Layout from "@/src/components/layout/Layout";
import Treatments from "@/src/components/treatments/Treatments";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb title="Treatments" />
      <Treatments />
      <CtaSection
        id="treatments-cta-title"
        animate={false}
        eyebrow="NOT SURE WHERE TO BEGIN?"
        title="Let's Find the Right Speciality for You."
        description="Tell us what you are looking for, and our team will help you understand the available options and the next steps."
        actions={[
          { label: "Speak to Our Team", href: "/contact-us" },
          {
            label: "Start Your Enquiry",
            href: "/contact-us#enquiry",
            variant: "primary",
          },
        ]}
      />
    </Layout>
  );
};

export default index;
