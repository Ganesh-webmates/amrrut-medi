import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Layout from "@/src/components/layout/Layout";
import PrivacyPolicy from "@/src/components/privacy-policy/PrivacyPolicy";
import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <Layout>
      <Breadcrumb title="Privacy Policy" />
      <PrivacyPolicy />
    </Layout>
  );
};

export default PrivacyPolicyPage;
