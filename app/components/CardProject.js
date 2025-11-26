import Image from "next/image";
import React from "react";
import { DiGithubBadge } from "react-icons/di";
import { RiLiveFill } from "react-icons/ri";
function CardProject({image, data, title, subTitle, gitHub, demo}) {
  return (
    <div>
      <div className="mx-auto max-w-md h-80 cursor-grab overflow-hidden rounded-md  shadow-lg group relative">
        <div className="absolute inset-0  transition-transform duration-[2000ms] ease-linear group-hover:-translate-y-150">
          <Image
            width={600}
            height={600}
            src={image}
            alt="Card Image"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t via-transparent   from-[#313131]"></div>
        <div className="absolute inset-x-0 bottom-0 z-20 p-4 text-gray-500 md:text-white ">
          <p className="mb-1 text-sm text-white text-opacity-80">
            Tanta Cairo • <time> {data}</time>
          </p>
          <div className="flex items-center justify-between text-white ">
            <h3 className="text-xl font-medium  ">{title} </h3>
            <div className="flex items-center space-x-4 text-[#c6c6c6]">
              <a href={gitHub} target="_blank" className="text-2xl ">
                <DiGithubBadge />
              </a>
              <a href={demo} target="_blank" className="text-xl ">
                <RiLiveFill />
              </a>
            </div>
          </div>
          <p className="mt-1 text-gray-300 text-opacity-10 text-sm">
            {subTitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CardProject;
