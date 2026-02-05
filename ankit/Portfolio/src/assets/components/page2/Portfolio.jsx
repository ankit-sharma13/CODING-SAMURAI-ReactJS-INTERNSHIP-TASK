import React from "react";
import java from "../../images/java.png";
import Python from "../../images/python_18894.png";
import Mongo from "../../images/Mongo.png";
import react from "../../images/React.png";
import Node from "../../images/Node.png";
import Express from "../../images/Express.png";

const Portfolio = () => {
  const cardItems = [
    {
      id: 1,
      logo: java,
      name: "Java",
    },
    {
      id: 2,
      logo: Python,
      name: "Python",
    },
    {
      id: 3,
      logo: Mongo,
      name: "MongoDB",
    },
    {
      id: 1,
      logo: react,
      name: "React",
    },
    {
      id: 1,
      logo: Node,
      name: "Node",
    },
    {
      id: 1,
      logo: Express,
      name: "Express",
    },
  ];

  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl contailner mx-auto px-4 md:mx-20"
    >
      <h1 className="text-4xl font-bold">Portfolio</h1>
      <h3 className="underline text-2xl font-semibold">Featured Project</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-5">
        {cardItems.map(({ id, logo, name }) => (
          <div
            className="md:w-75 md:h-87.5 border-2 rounded-lg hover:scale-105 cursor-pointer shadow-2xl  "
            key={id}
          >
            <img
              src={logo}
              className="w-28 ml-4 mt-2 rounded-full border "
              alt=""
            />
            <div className="m-4">
              <h2 className="font-bold mb-2 text-xl">{name}</h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fuga
                laboriosam, deleniti incidunt tempora totam laudantium.
              </p>
            </div>
            <div className="px-6 py-4 flex justify-around">
              <button className="bg-blue-700 text-xl text-white px-2.5  py-1 cursor-pointer  ">
                Video
              </button>
              <button className="bg-green-700 text-xl text-white px-2.5  py-1 cursor-pointer ">
                Source Code
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
