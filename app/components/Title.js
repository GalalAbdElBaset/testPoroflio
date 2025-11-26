"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
function Title({ title, heading, para }) {
    useEffect(() => {
      AOS.init({ duration: 1000, once: true }); // التهيئة
    }, []);
  return (
    <div className="w-11/12 lg:w-10/12 mx-auto py-8 md:py-13 ">
      <div className=" text-center">
        <p data-aos="fade-down" className="text-gray-500">
          {title}
        </p>
        <h2 data-aos="fade-up" className="text-6xl py-3">
          {heading}
        </h2>
        <p data-aos="fade-down" className="text-gray-500 md:w-6/12 mx-auto">
          {para}
        </p>
      </div>
    </div>
  );
}

export default Title;
