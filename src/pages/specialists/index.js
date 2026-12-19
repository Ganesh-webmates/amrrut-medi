import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Layout from "@/src/components/layout/Layout";
import Specialist from "@/src/components/specialist/Specialist";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb title="Specialists" />
      <Specialist />
    </Layout>
  );
};

export default index;
