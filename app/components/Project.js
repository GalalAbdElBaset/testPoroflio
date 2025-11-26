import React from "react";
import CardProject from "./CardProject";
import Title from "./Title";
const Projects = [
  {
    id: 4,
    image: "/p9.png",
    data: "23 Mar 2025",
    title: "FACTORYPRO",
    subTitle: "FACTORY Website Using Next.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521/Forever",
    demo: "https://forever-tau-ecru.vercel.app/",
  },

  {
    id: 5,
    image: "/p8.png",
    data: "28 Apr 2025",
    title: "COURSE-PLAYER",
    subTitle: "COURSE-PLAYER Website Using Next.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521",
    demo: "/",
  },
  {
    id: 6,
    image: "/7.png",
    data: "18 May 2025",
    title: "COFFEE",
    subTitle: "COFFEE Website Using Next.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521/Coffee",
    demo: "https://coffee-beryl-six.vercel.app/",
  },
  {
    id: 1,
    image: "/p4.png",
    data: "18 Sep 2024",
    title: "FOREVER",
    subTitle: "Ecommerce Website Using React.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521/Forever",
    demo: "https://forever-tau-ecru.vercel.app/",
  },
  {
    id: 2,
    image: "/p5.png",
    data: "10 Nov 2024",
    title: "HOTEL",
    subTitle: "  HOTEL Website Using React.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521/Hotel",
    demo: "https://youtu.be/dUNvwVdmd98?si=ojUPPXY0tjuKTLrE",
  },
  {
    id: 3,
    image: "/p3.png",
    data: "3 Jun 2025",
    title: "TOMATO",
    subTitle: "Food Website Using React.JS & Tailwind CSS",
    gitHub: "https://github.com/hussain521/Complete-Food-Delivery",
    demo: "https://complete-food-delivery-psi.vercel.app/",
  },
];
function Project() {
  return (
    <div id="project" className="w-11/12 lg:w-10/12 mx-auto  ">
      <div>
        <Title
          title="My Portfolio"
          heading="my latest work"
          para="Welcome to my web development portfolio! Explore a collection of projects showcasing
                  my expertise in front-end development."
        />
      </div>
      <div className="grid md:grid-cols-3 gap-8 ">
        {Projects.map((project, index) => (
          <CardProject
            key={index}
            title={project.title}
            image={project.image}
            data={project.data}
            subTitle={project.subTitle}
            gitHub={project.gitHub}
            demo={project.demo}
          />
        ))}
      </div>
    </div>
  );
}

export default Project;
