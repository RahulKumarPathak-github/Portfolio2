import React from "react";


import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";

import { DiMongodb } from "react-icons/di";
import { SiExpress } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import photo from '../assets/image.jpeg'
import { ReactTyped } from "react-typed";
const Home = () => {
  return (
    <>
      <div name="Home" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div className="flex flex-col md:flex-row ">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I m'a</h1>
              {/* <span className="text-red-700 font-bold">Developer</span> */}

              <ReactTyped
                className="text-red-700"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati
              iure officia vitae. Repellendus temporibus sit illum. Ullam dolor
              veritatis quasi facere quas quam distinctio sit autem explicabo
              repellendus, qui repellat.
            </p>

            <br />

            {/*social media icon*/}
            <div className="flex items-center flex-col md:flex-row justify-between space-y-6 md:space-y-0">
              <div className=" space-y-3">
                <h1 className="font-bold text-center">Availlable on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.facebook.com/" target="blank">
                         <FaSquareFacebook className="text-2xl cursor-pointer" />
                    </a>
               
                  </li>

                  <li>
                  <a href="https://www.linkedin.com/" target="blank">
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                 
                  </li>

                  <li>
                  <a href="https://www.youtube.com/" target="blank">
                      <IoLogoYoutube className="text-2xl cursor-pointer" />
                    </a>
                 
                  </li>

                  <li>
                    <a href="https://www.t.me.com/" target="blank">
                    <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                   
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold">Currently working on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <DiMongodb className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>

                  <li>
                    <SiExpress className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] " />
                  </li>

                  <li>
                    <FaReact className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] " />
                  </li>

                  <li>
                    <FaNodeJs className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="rounded-4xl md:w-1/2 md:ml-48 mt-8 md:mt-20 order-1">
            <img src={photo} className=" md:w-[450px] md:h-[450px]"  alt="" />
            
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};

export default Home;
