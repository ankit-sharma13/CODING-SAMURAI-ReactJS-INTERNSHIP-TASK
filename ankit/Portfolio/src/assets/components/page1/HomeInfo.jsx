import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { SiTailwindcss } from "react-icons/si";
import { RiNodejsLine } from "react-icons/ri";
import { DiJavascript } from "react-icons/di";
import { ReactTyped, Typed } from "react-typed";
import Profile from "../../images/ankit.jpeg";

const HomeInfo = () => {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto md:px-20 my-20 "
      >
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left */}
          <div className="md:w-1/2 mt-12 ml-4 md:mt-24 md:ml-4  order-2 md:order-1 ">
            <span>Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello , I'm a </h1>
              {/* <span className="text-red-900">DeveLoper</span> */}
              <ReactTyped
                className="text-yellow-600 font-bold"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p>
              Ankit Sharma – Engineering student (CSE – AIML), aspiring Web Developer and AI enthusiast with hands-on experience in Python OpenCV Image Processing and responsive web application development.
            </p>
            <br />
            {/* Social Media icons */}
            <div className="space-y-2 flex justify-between md:flex-row flex-col items-center ">
              {/* left icons */}
              <div>
                <h2 className="font-semibold text-center md:text-start">
                  Available On
                </h2>
                <ul className="flex space-x-3 ">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/ankit-sharma-19568b30b"
                      target="_blank"
                    >
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/profile.php?id=100067523647903" target="_blank">
                      <FaSquareFacebook className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/ankit._.sharma_13?igsh=OHVnZDNkM2hjb2ww"
                      target="_blank"
                    >
                      <FaSquareInstagram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/ankit._.sharma_13?igsh=OHVnZDNkM2hjb2ww"
                      target="_blank"
                    >
                      <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              {/* right icons */}
              <div>
                <h2 className="font-semibold text-center md:text-start">
                  Currently Working On
                </h2>
                <ul className="flex gap-4">
                  <DiJavascript className="text-2xl md:3xl hover:scale-110 rounded-full border border-blue-950 " />
                  <RiNodejsLine className="text-2xl md:3xl hover:scale-110 rounded-full border border-blue-950 " />
                  <SiTailwindcss className="text-2xl md:3xl hover:scale-110 rounded-full border border-blue-950 " />
                  <FaReact className="text-2xl md:3xl hover:scale-110 rounded-full border border-blue-950  " />
                </ul>
              </div>
            </div>
          </div>

          {/* right */}
          <div className="md:w-1/2 flex justify-center items-center mt-5 order-1  ">
            <img
              className="md:h-120 h-90 rounded-4xl "
              src={Profile}
              alt="Ankit Sharma's Profile"
            />
          </div>
        </div>
      </div>
      <br />
      <hr />
    </>
  );
};

export default HomeInfo;
