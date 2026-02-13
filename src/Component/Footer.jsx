import React from "react";

import { FaSquareFacebook } from "react-icons/fa6";
import { FaTelegram  } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";


const Footer = () => {
  return (
    <>
      <hr />
      <footer className="py-12">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 ">
          <div className=" flex flex-col items-center justify-center">
            <div className="flex space-x-8">
                <FaSquareFacebook  size={24} />
                <FaTelegram  size={24} />
                < IoLogoYoutube  size={24} />
            </div>
            <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col items-center">
                <p className="text-sm">

                    &copy; 2026 i am fresher rights
            
                </p>
                       
            <p className="text-sm">Super Rahul kumar pathak</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
