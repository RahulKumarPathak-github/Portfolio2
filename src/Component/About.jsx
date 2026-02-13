import React from "react";

const About = () => {
  return (
    <div name="About" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
<div>
          <h1 className="text-3xl font-bold mb-5 ">About</h1>
      <p>
        Hello, I'm Rahul kumar pathak, a passionate Web developer with a keen
        eye for MERN Stack . With a background in IT, I strive to create
        impactful and visually stunning Software solutions that leave a lasting
        impression.
      </p>

      <br />
      <h1 className="text-green-500 font-semibold text-xl">
        Education & Training
      </h1>
      <span>
        {" "}
        [Degree/Certification], [Institution], [Year] [Degree/Certification],
        [Institution], [Year] [Relevant Course], [Platform/Institution], [Year]
      </span>

      <br />
      <br />
      <h1 className="text-green-500 font-semibold text-xl">
        Skills & Expertise
      </h1>
      <span>
        {" "}
        Proficient in [Programming Languages] Experienced with [Software
        Tools/Technologies] Strong grasp of [Design Principles/Concepts]
        Excellent problem-solving skills Effective communicator and collaborator
      </span>
</div>
    </div>
  );
};

export default About;
