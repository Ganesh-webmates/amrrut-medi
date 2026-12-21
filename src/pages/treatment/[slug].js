import Head from "next/head";
import CtaSection from "@/src/common-components/cta-section/CtaSection";
import Layout from "@/src/components/layout/Layout";
import TreatmentDetail, {
  findTreatment,
  treatments,
} from "@/src/components/treatments/treatment-detail/TreatmentDetail";

export function getStaticPaths() {
  return {
    paths: treatments.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const treatment = findTreatment(params.slug);
  if (!treatment) return { notFound: true };
  return { props: { slug: treatment.slug } };
}

const TreatmentPage = ({ slug }) => {
  const treatment = findTreatment(slug);
  return (
    <Layout>
      <Head>
        <title>{treatment.title}</title>
        {treatment.intro && <meta name="description" content={treatment.intro} />}
      </Head>
      <TreatmentDetail slug={slug} />
      <CtaSection
        id="treatment-cta-title"
        animate={false}
        className="about-page-cta mb-5"
        eyebrow="HERE WHEN YOU NEED CLARITY"
        title="Ready to Take the Next Step?"
        description="Whether you are ready to explore treatment or simply gathering information, we are happy to hear from you. Nectar of Healing, Restoring Hope."
        actions={[
          { label: "View All Treatments", href: "/treatment" },
          {
            label: "Book a Consultation",
            href: "/contact-us#enquiry",
            variant: "primary",
          },
        ]}
      />
    </Layout>
  );
};

export default TreatmentPage;
