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
        className="text-accent mt-4 flex inline-block items-center font-semibold"
      >
        <div className="text-accent sm mb-5 flex space-x-4 lg:mb-0">
          <span>{linkText}</span>
          <ArrowRightIcon className="h-6 w-6 -rotate-45" />
        </div>
      </a>
    </div>
  );
};

export default CaseStudy;
