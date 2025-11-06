import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";

function ServiceCard({
  h1,
  h2,
  image,
  bg,
}: {
  bg: string;

  h1: string;
  h2: string;
  image: string;
}) {
  const styleHeading = () => {
    if (bg === "accent" || bg === "dark") return "bg-white";
    if (bg === "light") return "bg-accent";
  };
  const learnMore = () => {
    if (bg === "accent") return "bg-black text-accent";
    else if (bg === "dark") return "bg-white text-dark";
    else if (bg === "light") return "bg-black text-accent";
  };

  return (
    <div className="w-full">
      <div
        className={`${bg === "accent" ? "bg-accent" : bg === "dark" ? "bg-black" : "bg-light"} font-space-grotesk mx-auto flex max-w-150 flex-col items-center justify-between space-y-10 space-x-10 rounded-[2.813rem] border border-b-2 p-12.5 shadow sm:flex-row sm:items-stretch sm:space-y-0 xl:space-x-[4.812rem]`}
      >
        <div className="flex flex-col items-center gap-5 whitespace-nowrap sm:items-start sm:justify-between sm:gap-0">
          <div className="xl:text-h3-desk flex flex-col items-center justify-start text-base font-extrabold sm:items-start sm:text-2xl md:text-2xl">
            <h3
              className={`${styleHeading()} w-fit rounded-[0.438rem] px-[0.438rem]`}
            >
              {h1}
            </h3>
            <h3
              className={`${styleHeading()} w-fit rounded-[0.438rem] px-[0.438rem]`}
            >
              {h2}
            </h3>
          </div>
          {/*  */}

          <div className="flex cursor-pointer items-center space-x-3">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full border ${learnMore()}`}
            >
              <ArrowRightIcon className={`h-5 w-5 -rotate-18`} />
            </div>
            <span
              className={`${bg === "accent" || bg === "light" ? "text-black" : "text-white"} font-light`}
            >
              Learn more
            </span>
          </div>
        </div>

        <Image
          src={image}
          alt="illustrations"
          width={210}
          height={210}
          className="h-[150px] w-[150px] sm:h-[200px] sm:w-[200px] lg:h-40 lg:w-40 xl:h-[210px] xl:w-[210px]"
        />
      </div>
    </div>
  );
}

export default ServiceCard;
