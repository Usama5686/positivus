import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Companies from "./components/Companies";
import Services from "./components/Services";
import Button from "./components/Button";
import CaseStudies from "./components/CaseStudies";
import Accordion from "./components/Accordion";
import Teams from "./components/Teams";
import Testimonials from "./components/Testimonials";
import SectionHeading from "./components/SectionHeading";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="mx-auto px-6 lg:pt-4 xl:max-w-[1440px] xl:pt-15 2xl:px-0">
      <div className="mx-auto xl:max-w-7xl">
        {/* max-w-7xl === 1280px */}
        <Navbar />

        <HeroSection />

        <Companies />

        <Services />

        {/* Lets make things happen Section */}
        <div className="bg-light relative mt-[6.969rem] flex flex-col-reverse items-center rounded-[2.813rem] p-15 lg:flex-row">
          <div className="space-y-10 text-center lg:w-125 lg:text-left">
            <h3 className="lg:text-h3-desk text-2xl font-extrabold sm:text-4xl md:text-6xl">
              Lets make things happen
            </h3>
            <p className="lg:text-p-desk sm:text-xl">
              Contact us today to learn more about how our digital marketing
              services can help your business grow and succeed online.
            </p>
            <Button background="dark" text="Get your free proposal" />
          </div>

          <Image
            src="/assets/illustrations/Illustration.svg"
            alt="get your free proposal"
            width={359}
            height={394}
            className="mb-10 h-auto w-60 sm:w-80 md:w-96 lg:absolute lg:right-[135px] lg:-bottom-13 lg:h-[394px] lg:w-[359px]"
          />
        </div>

        <CaseStudies />
        {/* Our Working Process */}
        <Accordion />

        {/* Team */}
        <Teams />

        {/* Testimonials */}
        <div>
          <SectionHeading
            heading="Testimonials"
            text1="Hear from Our Satisfied Clients: Read Our Testimonials "
            text2="to Learn More about Our Digital Marketing Services"
          />
          <div className="mt-[85px]">
            <Testimonials />
          </div>
        </div>

        {/* Contact Us */}
        <ContactUs />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
