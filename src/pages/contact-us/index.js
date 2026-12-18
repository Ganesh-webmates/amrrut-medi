import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import EnquiryForm from "@/src/components/contact-us/enquiry-form/EnquiryForm";
import FindTheWay from "@/src/components/contact-us/find-the-way/FindTheWay";
import WayToConnect from "@/src/components/contact-us/way-to-connect/WayToConnect";
import Layout from "@/src/components/layout/Layout";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb title="Contact Us" />
      <WayToConnect />
      <EnquiryForm />
      <FindTheWay />
    </Layout>
  );
};

export default index;
