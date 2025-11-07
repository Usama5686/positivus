import ServiceCard from "./ServiceCard";
import content from "@/../public/assets/illustrations/content.svg";
import email from "@/../public/assets/illustrations/email.svg";
import pay from "@/../public/assets/illustrations/pay.svg";
import seo from "@/../public/assets/illustrations/seo.svg";
import social from "@/../public/assets/illustrations/social.svg";
import tracking from "@/../public/assets/illustrations/tracking.svg";
import SectionHeading from "./SectionHeading";

const _services = [
  { id: 1, h1: "Search Engine", h2: "Optimization", image: seo, bg: "light" },
  { id: 2, h1: "Pay-per-click", h2: "advertising", image: pay, bg: "accent" },
  { id: 3, h1: "Social Media", h2: "Marketing", image: social, bg: "dark" },
  { id: 4, h1: "Email", h2: "Marketing", image: email, bg: "light" },
  { id: 5, h1: "Content", h2: "Creation", image: content, bg: "accent" },
  { id: 6, h1: "Analytics and", h2: "Tracking", image: tracking, bg: "dark" },
];

function Services() {
  return (
    <div>
      <SectionHeading
        heading="Services"
        text1="At our digital marketing agency, we offer a range of services to"
        text2="help businesses grow and succeed online. These services include:"
      />

      <div className="mt-23 grid auto-rows-fr grid-cols-1 place-items-center gap-10 lg:grid-cols-2">
        {_services.map(({ id, h1, h2, image, bg }, index) => (
          <ServiceCard
            key={id}
            h1={h1}
            h2={h2}
            image={image}
            bg={bg}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default Services;
