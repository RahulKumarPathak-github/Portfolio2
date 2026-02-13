
import React from "react";
import experse from '../../public/experse.png'
import mogodb from '../../public/mogodb.png'
import node from '../../public/node.png'
import react from '../../public/react.png'

const Experiance = () => {

  const cardItem = [
    { id: 1, logo: mogodb, name: "MongoDB" },
    { id: 2, logo: experse, name: "Express" },
    { id: 3, logo: react, name: "ReactJS" },
    { id: 4, logo: node, name: "NodeJS" },
  ];

  return (
    <div
      // name="Portfolio"
      name="Experiance"
      className="max-w-screen-2xl text-center container mx-auto px-4 md:px-20 mt-10"
    >
      <h1 className="text-3xl font-bold mb-5">Experiance</h1>
      <span className="underline font-semibold">I am Fresher</span>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 my-5">
        {cardItem.map(({ id, logo, name }) => (
          <div
            key={id}
            className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-4 cursor-pointer hover:scale-110 duration-300"
          >
            {/* Logo Centered */}
            <img
              src={logo}
              alt={name}
              className="mx-auto w-[120px] h-[120px] p-2 rounded-full border-[2px]"
            />

            <div className="mt-3">
              <div className="font-bold text-xl mb-2">{name}</div>
              <p className="text-gray-700 text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>

            <div className="mt-4 space-x-3">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
                Video
              </button>
              <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                Source Code
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiance;