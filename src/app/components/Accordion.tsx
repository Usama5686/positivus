"use client";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import SectionHeading from "./SectionHeading";

function Accordion() {
  const accordionData = [
    {
      id: 1,
      title: "Consultation",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      id: 2,
      title: "Research and Strategy Development",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      id: 3,
      title: "Implementation",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      id: 4,
      title: "Monitoring and Optimization",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      id: 5,
      title: "Reporting and Communication",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      id: 6,
      title: "Continual Improvement",
      content:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
  ];
  const [openId, setOpenId] = useState(1); // Set the initial open item

  const toggleAccordion = (id: any) => {
    setOpenId(openId === id ? null : id);
  };
  return (
    <div>
      <SectionHeading
        heading="Our Working Process "
        text1="Step-by-Step Guide to Achieving "
        text2="Your Business Goals"
      />
      <div className="mx-auto mt-20 w-full space-y-4">
        {accordionData.map((item) => (
          <div key={item.id}>
            <div
              className={`hover:bg-accent transform cursor-pointer rounded-3xl transition-colors delay-75 duration-300 lg:rounded-[45px] ${openId === item.id ? "bg-accent" : "bg-light text-gray-800 shadow-md"} border border-b-6 px-10 py-5 md:px-[60px] md:py-[41px]`}
              onClick={() => toggleAccordion(item.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-[25px] font-semibold">
                  <h1 className="lg:text-h1-desk text-xl sm:text-2xl">
                    0{item.id}
                  </h1>
                  <h2 className="lg:text-h3-desk text-lg sm:text-xl">
                    {item.title}
                  </h2>
                </div>
                {/* Plus/Minus Icon */}
                <div className="bg-light text-dark border-dark ml-4 shrink-0 transform rounded-full border-[0.5px] p-2 transition-transform duration-300">
                  {openId === item.id ? (
                    <MinusIcon className="h-6 w-6" />
                  ) : (
                    <PlusIcon className="h-6 w-6" />
                  )}
                </div>
              </div>

              {/* Collapsible Content */}
              <div
                className={`transition-max-height overflow-hidden duration-500 ease-in-out ${
                  openId === item.id && item.content
                    ? "max-h-96" // Adjust this for your content height
                    : "max-h-0"
                } `}
              >
                <hr className="my-[30px]" />
                {item.content && <p className="text-sm">{item.content}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accordion;
