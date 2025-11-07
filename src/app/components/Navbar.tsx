"use client";

import Image from "next/image";
import logo from "../../../public/assets/logo/logo_dark.png";
import Button from "./Button";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navItems = ["About Us", "Services", "Use Cases", "Pricing", "Blog"];

export default function Navbar() {
  return (
    <Disclosure as="nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-6 lg:py-0">
        {/* logo */}
        <Image
          src={logo}
          alt="Positivus dark logo"
          width={219}
          height={56}
          loading="eager"
          priority
          className="h-auto w-[140px] sm:w-[219px]"
        />

        {/* desktop nav */}
        <div className="lg:text-p-tab xl:text-p-desk text-dark hidden items-center space-x-10 font-light lg:flex">
          {navItems.map((item) => (
            <span
              key={item}
              className="transform cursor-pointer transition delay-100 duration-200 hover:text-lime-500"
            >
              {item}
            </span>
          ))}
          <Button text="Request a quote" background="light" />
        </div>

        {/* mobile menu button */}
        <DisclosureButton className="p-2 lg:hidden">
          <Bars3Icon className="size-6 data-open:hidden sm:size-8" />
          <XMarkIcon className="hidden size-6 data-open:block sm:size-8" />
        </DisclosureButton>
      </div>

      {/* mobile panel */}
      <DisclosurePanel className="px-6 pb-6 lg:hidden">
        <div className="text-p-desk text-dark flex flex-col space-y-4 font-light">
          {navItems.map((item) => (
            <span
              key={item}
              className="transform cursor-pointer transition delay-100 duration-200 hover:text-lime-500"
            >
              {item}
            </span>
          ))}
          <Button text="Request a quote" background="light" />
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
