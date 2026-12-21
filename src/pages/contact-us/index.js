import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import EnquiryForm from "@/src/components/contact-us/enquiry-form/EnquiryForm";
import CtaSection from "@/src/common-components/cta-section/CtaSection";
import WayToConnect from "@/src/components/contact-us/way-to-connect/WayToConnect";
import Layout from "@/src/components/layout/Layout";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb title="Contact Us" />
      <WayToConnect />
      <EnquiryForm />
      <CtaSection
        id="contact-cta-title"
        eyebrow="AMRRUT MEDI"
        title="Your Questions Matter. Let's Find the Way Forward."
        description="Whether you are ready to explore treatment or simply gathering information, we are happy to hear from you."
        tagline="Nectar of Healing, Restoring Hope."
        actions={[
          { label: "Speak to Our Team", href: "/contact-us" },
          { label: "Begin Your Enquiry", href: "/contact-us", variant: "primary" },
        ]}
      />
    </Layout>
  );
};

export default index;
