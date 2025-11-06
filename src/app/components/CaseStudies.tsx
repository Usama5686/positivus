import CaseStudy from "./CaseStudy";
import SectionHeading from "./SectionHeading";

function CaseStudies() {
  return (
    <div>
      <SectionHeading
        heading="Case Studies"
        text1="Explore Real-Life Examples of Our Proven Digital Marketing "
        text2="Success through Our Case Studies"
      />

      <div className="bg-dark mt-20 rounded-[4.375rem] p-6 text-white md:p-10">
        <div className="flex flex-col space-y-8 md:space-y-0 md:space-x-8 lg:flex-row">
          <CaseStudy
            description="For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales."
            linkText="Learn more"
          />
          <CaseStudy
            description="For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic."
            linkText="Learn more"
          />
          <CaseStudy
            description="For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales."
            linkText="Learn more"
          />
        </div>
      </div>
    </div>
  );
}

export default CaseStudies;
