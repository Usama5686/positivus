"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import vectorArt from "@/../public/assets/Illustration.svg"; // <-- your SVG file path
import SectionHeading from "./SectionHeading";

import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function ContactUs() {
  const [selected, setSelected] = useState("say-hi");
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });
  const controls = useAnimation();

  // Animation direction logic
  const variants = {
    hidden: {
      opacity: 0,
      y: 0,
      x: -80,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.5, easeOut: "easeOut", delay: 0.1 },
    },
  };

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  return (
    <div ref={ref}>
      <SectionHeading
        heading="Contact Us"
        text1="Connect with Us: Let's Discuss Your "
        text2="Digital Marketing Needs"
      />
      <div className="bg-light relative mx-auto mt-20 flex w-full max-w-5xl flex-col items-center justify-between overflow-hidden rounded-[45px] p-6 py-10 shadow-sm md:flex-row md:p-12 md:pl-14 lg:max-w-full lg:pl-26">
        <motion.form
          variants={variants}
          initial="hidden"
          animate={controls}
          className="bg-pink w-full max-w-md flex-1 space-y-[25px]"
        >
          <div className="mb-10 flex items-center gap-6">
            <label className="flex cursor-pointer items-center gap-2 select-none">
              <input
                type="radio"
                name="contactType"
                value="say-hi"
                checked={selected === "say-hi"}
                onChange={() => setSelected("say-hi")}
                className="hidden"
              />
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border border-black transition-all duration-200 ${
                  selected === "say-hi" ? "" : "bg-white"
                }`}
              >
                {selected === "say-hi" && (
                  <span className="bg-accent h-3 w-3 rounded-full"></span>
                )}
              </span>
              <span className="text-sm font-medium text-black md:text-base">
                Say Hi
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 select-none">
              <input
                type="radio"
                name="contactType"
                value="get-quote"
                checked={selected === "get-quote"}
                onChange={() => setSelected("get-quote")}
                className="hidden"
              />
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border border-black transition-all duration-200 ${
                  selected === "get-quote" ? "" : "bg-white"
                }`}
              >
                {selected === "get-quote" && (
                  <span className="bg-accent h-3 w-3 rounded-full"></span>
                )}
              </span>
              <span className="text-sm font-medium text-black md:text-base">
                Get a Quote
              </span>
            </label>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">
              Name
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full rounded-[14px] border border-gray-900 bg-white px-3 py-5 pl-5 focus:ring-2 focus:ring-lime-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">
              Email*
            </label>
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full rounded-[14px] border border-gray-900 bg-white px-3 py-5 pl-5 focus:ring-2 focus:ring-lime-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-800">
              Message*
            </label>
            <textarea
              placeholder="Message"
              required
              rows={6}
              className="w-full rounded-[14px] border border-gray-900 bg-white px-3 py-3 pl-5 focus:ring-2 focus:ring-lime-400 focus:outline-none"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-[14px] bg-black py-5 font-medium text-white transition hover:bg-gray-800"
          >
            Send Message
          </button>
        </motion.form>

        {/* Right Side - Vector SVG */}

        <motion.div
          variants={{
            hidden: {
              opacity: 0,
              y: 0,
              x: 80,
            },
            visible: {
              opacity: 1,
              y: 0,
              x: 0,
              transition: { duration: 0.5, ease: "easeOut", delay: 0.1 },
            },
          }}
          initial="hidden"
          animate={controls}
          className="absolute -right-46 hidden md:inline-flex lg:-right-70"
        >
          <Image
            src={vectorArt}
            alt="Decorative vector art"
            width={648}
            height={648}
            className="md:w-[400px] lg:w-[600px]"
            priority
          />
        </motion.div>
      </div>
    </div>
  );
}
