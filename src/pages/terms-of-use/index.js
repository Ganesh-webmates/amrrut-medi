import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Layout from "@/src/components/layout/Layout";
import TermsOfUse from "@/src/components/terms-of-use/TermsOfUse";
import React from "react";

const TermOfUsePage = () => {
  return (
    <Layout>
      <Breadcrumb title="Terms of Use" />
      <TermsOfUse />
    </Layout>
  );
};

export default TermOfUsePage;
