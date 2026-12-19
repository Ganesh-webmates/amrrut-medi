import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Layout from "@/src/components/layout/Layout";
import Treatments from "@/src/components/treatments/Treatments";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb title="Treatments" />
      <Treatments />
    </Layout>
  );
};

export default index;
