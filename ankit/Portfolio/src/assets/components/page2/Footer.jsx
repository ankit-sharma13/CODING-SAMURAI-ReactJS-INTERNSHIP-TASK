import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="py-2">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="flex flex-col items-center justify-center">
            <div>
              <ul className="flex space-x-3 ">
                <li>
                  <a
                    href="https://www.linkedin.com/in/nasir-khan-647847212"
                    target="_blank"
                  >
                    <FaFacebook size={24} className="cursor-pointer" />
                  </a>
                </li>

                <li>
                  <a href="" target="_blank">
                    <FaTwitter size={24} className="cursor-pointer" />
                  </a>
                </li>

                <li>
                  <a href="" target="_blank">
                    <FaInstagram size={24} className="cursor-pointer" />
                  </a>
                </li>

                <li>
                  <a href="" target="_blank">
                    <FaLinkedin size={24} className="cursor-pointer" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-gray-700 flex flex-col items-center py-4">
              <p className="">&copy; 2026 NK Company. All Rights reserved </p>
              <p>Supportive Partner ❤️ Shahbaz</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
