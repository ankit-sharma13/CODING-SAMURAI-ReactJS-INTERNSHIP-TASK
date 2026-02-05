import React from "react";
import javas from "../../images/java_script.png";
import css from "../../images/css.png";
import java from "../../images/Java.png";
import oracle from "../../images/oracle.png";
import spring from "../../images/spring.png";
import springboot from "../../images/springboot.png";
import tailwind from "../../images/tailwind.png";

const Experience = () => {
  const cardItems = [
    {
      id: 1,
      logo: javas,
      name: "javaScript",
    },
    {
      id: 2,
      logo: oracle,
      name: "Oracle",
    },
    {
      id: 3,
      logo: css,
      name: "CSS",
    },
    {
      id: 4,
      logo: spring,
      name: "Spring",
    },
    {
      id: 6,
      logo: springboot,
      name: "springBoot",
    },
    {
      id: 7,
      logo: tailwind,
      name: "tailwind css",
    },
    {
      id: 8,
      logo: java,
      name: "java",
    },
  ];

  return (
    <div
      name="Experience"
      className="max-w-screen-2xl contailner mx-auto px-4 md:mx-20"
    >
      <h1 className="text-3xl font-bold">Experience</h1>
      <p className="font-semibold mb-2">
        I've more then 2 years of experience in below technologies.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-5 py-3 gap-4">
        {cardItems.map(({ id, logo, name }) => (
          <div
            className="rounded-full h-full hover:scale-105 cursor-pointer md:h-55 border md:w-50 flex flex-col content-center items-center shadow-2xl "
            key={id}
          >
            <img className="w-40 rounded-full mt-2 p-1" src={logo} alt="" />
            <h1 className="font-semibold text-xl mt-3 ">{name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
