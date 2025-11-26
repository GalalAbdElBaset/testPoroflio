"use client";
import { useEffect } from "react";
import AOS from "aos";
function Card({ icon, title, subTitle }) {
    useEffect(() => {
      AOS.init({ duration: 1000, once: true }); // التهيئة
    }, []);
  return (
    <div>
      <div
        data-aos="flip-down"
        className="border border-gray-200 text-gray-800 p-5 rounded-lg  shadow-sm hover:bg-gray-100/50 transition-all cursor-pointer"
      >
        <span className="text-4xl">{icon}</span>
        <h3 className="text-3xl py-5">{title}</h3>
        <p className="text-sm text-gray-500">{subTitle}</p>
        <p className="pt-5 text-gray-400 text-xs flex cursor-pointer">
          Read More....{" "}
          <svg
            className="ms-1 mt-1"
            width="14"
            height="11"
            viewBox="0 0 18 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.11523 5.21762H17.3488M17.3488 5.21762L13.2904 0.888672M17.3488 5.21762L13.2904 9.54657"
              stroke="#99a1af"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>
    </div>
  );
}

export default Card;
