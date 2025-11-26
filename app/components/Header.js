"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FiAlignRight } from "react-icons/fi";
import { PiPhoneCallThin } from "react-icons/pi";
import { LuUserRoundPlus } from "react-icons/lu";
import { AiOutlineMoon } from "react-icons/ai";

import DarkModeToggle from "./DarkModeToggle";
function Header() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // التهيئة
  }, []);
  const [open, setOpen] = useState(false);

  return (
    <div className="w-11/12 lg:w-10/12 mx-auto flex justify-between items-center pt-6 relative  ">
      {/* Logo */}
      <div>
        <h1 className=" text-3xl font-semibold flex items-center">
          GALAL
          <svg
            className="ms-1 mt-2 md:mt-4"
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="5" cy="5" r="5" fill="#e17100" />
          </svg>
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:block ">
        <nav>
          <ul className="flex justify-between items-center space-x-10 text-lg">
            <li>
              <Link className="text-amber-600 " href="/">
                Home
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#about"
              >
                About me
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#services"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#project"
              >
                My work
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Right Section */}
      <div className="flex justify-between items-center space-x-2 md:space-x-5">
        {/* Connect Button */}
        <DarkModeToggle />

        <Link
          href="#conect"
          className="md:border border-[#A7A7A7] md:px-8  md:py-2 rounded-full  text-lg text-[#4D4D4D]"
        >
          <span className="text-sm hidden md:flex   items-center">
            <PiPhoneCallThin className="me-2 text-xl" /> Connect
          </span>
          <LuUserRoundPlus className="text-2xl mx-1 md:hidden" />
        </Link>
        {/* Mobile Menu Toggle */}
        <div
          className="block lg:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {!open ? (
            <FiAlignRight className="text-2xl" />
          ) : (
            <span className="text-2xl">X</span>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="absolute top-full right-0 mt-4 lg:hidden block w-full bg-white/50 backdrop-blur-md rounded-xl p-4 shadow z-50">
          <ul className="flex flex-col space-y-6 text-lg text-[#4D4D4D]">
            <li>
              <Link className="text-amber-600 " href="/">
                Home
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#about"
              >
                About me
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#services"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-amber-600 transition-all"
                href="#project"
              >
                My work
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

export default Header;
