"use client";
import Title from "./Title";
import Card from "./Card";
import { FaGlobe } from "react-icons/fa";
import { BsAndroid2 } from "react-icons/bs";
import { CgFigma } from "react-icons/cg";
import { FaFileImage } from "react-icons/fa6";


const Cards = [
  {
    id: 1,
    icon: <FaGlobe />,
    title: "Web design",
    subTitle: "Web development is the process of building, programming...",
  },
  {
    id: 2,
    icon: <BsAndroid2 />,
    title: "Mobile app",
    subTitle: "Web development is the process of building, programming...",
  },
  {
    id: 3,
    icon: <CgFigma />,
    title: "UI/ UX design",
    subTitle: "Web development is the process of building, programming...",
  },
  {
    id: 4,
    icon: <FaFileImage />,
    title: "Graphics design",
    subTitle: "Web development is the process of building, programming...",
  },
];
function Service() {

  return (
    <div className="" id="services" >
      <div>
        <div>
          <Title
            title="What i offers"
            heading="my services    "
            para="I’m a Frontend Developer from Tanta, working at CODEXA and Developer 30. Specialized in building responsive, modern, and high-performance web interfaces."
          />
          <div className="w-11/12 lg:w-10/12 mx-auto py-8">
            <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-4 ">
              {Cards.map((card, index) => (
                <Card
                 
                  key={card.id}
                  icon={card.icon}
                  title={card.title}
                  subTitle={card.subTitle}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
