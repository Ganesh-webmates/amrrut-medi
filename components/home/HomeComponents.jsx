import React from "react";
import Layout from "../layout/Layout";
import Banner from "./banner/Banner";
import SupportServices from "./support-services/SupportServices";

const HomeComponents = () => {
  return (
    <Layout>
      <Banner />
      <SupportServices />
    </Layout>
  );
};

export default HomeComponents;