import { ArrowRightIcon } from "@heroicons/react/24/outline";

// components/Card.js
const CaseStudy = ({
  description,
  linkText,
}: {
  description: string;
  linkText: string;
}) => {
  return (
    <div className="flex-1 border-b-2 border-white p-6 last:border-r-0 last:border-b-0 md:p-10 lg:border-r-2 lg:border-b-0">
      <p className="text-p-desk text-gray-300">{description}</p>
      <a
        href="#"
        className="group text-accent mt-4 flex w-fit items-center font-semibold"
      >
        <div className="text-accent sm mb-5 flex space-x-4 lg:mb-0">
          <span className="transition duration-150 group-hover:underline group-focus:underline">
            {linkText}
          </span>
          <ArrowRightIcon className="h-6 w-6 -rotate-45 transition-transform duration-200 group-hover:rotate-0 group-focus:rotate-0" />
        </div>
      </a>
    </div>
  );
};

export default CaseStudy;
