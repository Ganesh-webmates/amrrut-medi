import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Compliance from "@/src/components/compliance/Compliance";
import Layout from "@/src/components/layout/Layout";
import React from "react";

const CompliancePage = () => {
  return (
    <Layout>
      <Breadcrumb title="Compliance" />
      <Compliance />
    </Layout>
  );
};

export default CompliancePage;
