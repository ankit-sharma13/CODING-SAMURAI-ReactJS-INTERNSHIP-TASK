import React, { useState } from "react";
import Logo from "../../images/Logo.png";
import { IoMenu } from "react-icons/io5";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menu, setmenu] = useState(false);
  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "Portfolio" },
    { id: 3, text: "Experience" },
    { id: 4, text: "About" },
    { id: 5, text: "Contact" },
  ];

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 shadow-md">
      <div className="flex justify-between items-center">
        <section className="flex items-center space-x-2">
          <img className="w-10 h-10" src={Logo} alt="" />
          <div>
            <h1 className="font-bold text-xl">
              <span className="text-red-500">Ankit</span> Sharma
            </h1>
            <p className="text-sm">Web Developer</p>
          </div>
        </section>
        {/* Dextop Navbar */}
        <ul className="hidden md:flex gap-4  ">
          {navItems.map(({ id, text }) => (
            <li
              className="hover:scale-105 duration-200 cursor-pointer"
              key={id}
            >
              <Link
                to={text}
                smooth={true}
                duration={500}
                offset={-70}
                activeClass="active "
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="md:hidden "
        onClick={() => {
          setmenu(!menu);
        }}
      >
        {menu ? <IoCloseSharp size={32} /> : <IoMenu size={32} />}
      </div>
      {/* Mobile Navbar */}
      {menu && (
        <ul className="md:hidden flex flex-col h-screen justify-center items-center ">
          {navItems.map(({ id, text }) => (
            <li
              className="hover:scale-105 duration-200 font-semibold cursor-pointer space-y-4 "
              key={id}
            >
              <Link
                onClick={() => {
                  setmenu(!menu);
                }}
                to={text}
                smooth={true}
                duration={500}
                offset={-70}
                activeClass="active "
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Navbar;
