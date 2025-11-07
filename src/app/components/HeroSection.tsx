"use client";

import { motion, useAnimation } from "framer-motion";

import Button from "./Button";
import speaker from "@/../public/assets/speaker.png";
import Image from "next/image";
import ScrollFade from "./animation/ScrollFade";

export default function HeroSection() {
  // Step 1: setup intersection observer
  const controls = useAnimation();

  return (
    <section className="flex flex-col-reverse items-center font-black lg:mt-17.5 lg:justify-between xl:flex-row">
      {/* LEFT SIDE - TEXT */}

      <ScrollFade direction="up">
        <div className="flex max-w-sm flex-col items-center justify-center space-y-[2.188rem] text-center md:max-w-[590px] lg:max-w-4xl xl:max-w-[531px] xl:items-start xl:text-start">
          <h1 className="lg:text-h1-desk text-2xl leading-normal font-extrabold md:text-4xl">
            Navigating the digital landscape for success
          </h1>
          <p className="lg:text-p-desk md:text-p-tab leading-normal font-light md:font-normal">
            Our digital marketing agency helps businesses grow and succeed
            online through a range of services including SEO, PPC, social media
            marketing, and content creation.
          </p>
          <Button text="Book a consultant" background="dark" />
        </div>
      </ScrollFade>

      {/* RIGHT SIDE - IMAGE */}

      <ScrollFade direction="right" delay={0.2}>
        <Image
          src={speaker}
          alt="Digital marketing speaker illustration"
          width={600}
          height={516}
          loading="eager"
          priority
          className="h-auto w-[300px] sm:w-[480px] xl:w-[600px]"
        />
      </ScrollFade>
    </section>
  );
}
