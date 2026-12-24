import Breadcrumb from "@/src/common-components/breadcrumb/Breadcrumb";
import Layout from "@/src/components/layout/Layout";
import SpecialistDetail from "@/src/components/specialist/specialist-detail/SpecialistDetail";
import React from "react";

const index = () => {
  return (
    <Layout>
      <Breadcrumb />
      <SpecialistDetail />
    </Layout>
  );
};

export default index;
