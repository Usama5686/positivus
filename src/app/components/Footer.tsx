"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "./Button";
import { useAnimation, motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { delay } from "motion";

const navItems = ["About Us", "Services", "Use Cases", "Pricing", "Blog"];
function Footer() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const controls = useAnimation();

  // Animation direction logic
  const variants = {
    hidden: {
      opacity: 0,
      y: 220,
      x: 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.5, easeOut: "easeOut", delay: 0.2 },
    },
  };

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);
  return (
    <motion.footer
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={controls}
      className="mt-[140px] rounded-t-4xl bg-black p-12 text-white md:p-[60px]"
    >
      <div className="mx-auto flex max-w-7xl items-start justify-between py-6 lg:items-center lg:py-0">
        {/* logo */}

        <div className="flex flex-col space-y-10 lg:space-y-0">
          <Image
            src="/assets/logo/Logo_light.png"
            alt="dark logo"
            width={219}
            height={56}
            loading="eager"
            priority
            className="h-auto w-[170px] sm:w-[219px]"
          />
          <div className="text-p-desk flex flex-col space-y-4 font-light sm:flex-row sm:space-x-6 lg:hidden">
            {navItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="lg:text-p-tab xl:text-p-desk hidden items-center space-x-10 font-light lg:flex">
          {navItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
          <Image
            src="/assets/ln.svg"
            alt="dark logo"
            width={30}
            height={30}
            loading="lazy"
          />
          <Image
            src="/assets/fb.svg"
            alt="dark logo"
            width={30}
            height={30}
            loading="lazy"
          />
          <Image
            src="/assets/tw.svg"
            alt="dark logo"
            width={30}
            height={30}
            loading="lazy"
          />
        </div>
        {/* desktop nav */}

        {/* mobile menu button */}
      </div>

      <div className="mt-[66px] space-y-6 md:flex md:items-center md:space-y-0 md:space-x-3 lg:justify-between">
        <div className="text-p-desk space-y-6 font-light lg:space-y-4">
          <p className="bg-accent text-h4-desk w-fit rounded-lg px-2 font-extrabold text-black">
            Contact us:
          </p>
          <p>Email: info@positivus.com</p>
          <p>Phone: 555-567-8901</p>
          <p>
            Address: 1234 Main St
            <br />
            Moonstone City, Stardust State 12345
          </p>
        </div>

        <div className="bg-dark flex max-w-[634px] grow flex-col space-y-6 rounded-[14px] px-3 py-[30px] sm:px-10 sm:py-[58px] lg:flex-row lg:items-center lg:space-y-0 lg:space-x-5">
          <div className="grow">
            <input
              type="text"
              placeholder="Email"
              className="w-full rounded-[14px] border border-white px-3 py-5 pl-7 focus:ring-2 focus:ring-lime-400 focus:outline-none"
            />
          </div>
          <Button background="accent" text="Subscribe to news" />
        </div>
      </div>
      <hr className="my-[50px]" />
      <p>
        © 2023 Positivus. All Rights Reserved.
        <span className="ml-10">Privacy Policy</span>
      </p>
    </motion.footer>
  );
}

export default Footer;
