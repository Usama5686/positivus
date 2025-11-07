"use client";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    text: `"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."`,
    name: "John Smith",
    role: "Marketing Director at XYZ Corp",
  },
  {
    id: 2,
    text: `"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."`,
    name: "Sarah Jones",
    role: "Founder at Pixelify",
  },
  {
    id: 3,
    text: `"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."`,
    name: "Michael Carter",
    role: "CEO at NovaLabs",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="bg-dark relative overflow-hidden rounded-[45px] p-6 py-14 text-white">
      {/*  */}
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {testimonials.map((t) => (
          <div key={t.id} className="min-w-full px-6">
            <div className="">
              <div className="bg-dark text-light border-accent relative inline-block rounded-[45px] border p-[52px]">
                <p className="leading-normal">{t.text}</p>

                {/* tail */}
                <div className="border-accent bg-dark absolute -bottom-[13px] left-15 h-6 w-6 rotate-45 border-r border-b"></div>
              </div>

              <div className="mt-6 sm:ml-18">
                <p className="text-accent text-h4-desk font-semibold">
                  {t.name}
                </p>
                <p className="text-light/70 text-p-desk">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* arrows */}

      {/* dots */}
      <div className="mt-10 flex items-center justify-around">
        <button
          onClick={prev}
          className="hover:text-light cursor-pointer text-gray-400"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div className="flex space-x-5">
          {testimonials.map((_, i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.0099 2.05941L14 0L11.9604 7.0099L14 14L7.0099 11.9604L0 14L2.05941 7.0099L0 0L7.0099 2.05941Z"
                fill={i === index ? "#B9FF66" : "#FFFFFF"}
                // fill="#B9FF66"
              />
            </svg>
          ))}
        </div>

        <button
          onClick={next}
          className="hover:text-light cursor-pointer text-gray-400"
        >
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
