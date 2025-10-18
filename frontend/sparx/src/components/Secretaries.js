"use client";
import { useEffect, useRef, useLayoutEffect } from "react";
import TeamCard from "./TeamCard";
import gsap from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
gsap.registerPlugin(ScrollTrigger);
const SECRETARIES = [
  {
    designation: "SPORTS ‏‏‎ ‎‏‏‎ SECRETARY",
    name: "Alroy Fernandes",
    img: "/secretaries/alroy png.png",
  },
  {
    designation: "J. SPORTS SECRETARY",
    name: "Unnati Helekar",
    img: "/secretaries/unnati png.png",
  },
 
  {
    designation: "A. SPORTS SECRETARY",
    name: "Aryan Gupta",
    img: "/secretaries/aryan png.png",
  },
];
const admtlVariantschild = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};
const admtlVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.2,
    },
  },
};
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
const Secretaries = () => {
  return (
    <div className="secretaries text-center  h-full">
      <div className="sectitle sparks-grad flex  justify-center  ">
        <motion.h1
         id="secretaries"
          className="sech1 text-6xl font-bold p-5"
          variants={admtlVariants}
          initial="hidden"
          whileInView="visible"
        >
          {"Secretaries".split(" ").map((letter, index) => {
            return letter.split("").map((l, i) => (
              <motion.span
                key={i}
                className=" inline-block text-6xl font-black "
                variants={admtlVariantschild}
              >
                {l}
              </motion.span>
            ));
          })}
        </motion.h1>
      </div>

      {/* <div className=" sec-card w-full   p-4   gap-1  grid grid-cols-1 md:grid-cols-2 justify-items-center">
        {SECRETARIES.map((elem, inx) => {
          return (
            <TeamCard
              key={inx}
              name={elem.name}
              description={elem.designation}
              img={elem.img}
            
              
            />
          );
        })}
      </div> */}
      <div className=" sec-card w-full sm:justify-center sm:flex-row  items-center    p-4   gap-1   flex flex-col">
        {SECRETARIES.map((elem, inx) => {
          return (
            <TeamCard
              key={inx}
              name={elem.name}
              description={elem.designation}
              img={elem.img}
            />
          );
        })}
      </div>
      <div id="secretaries"></div>
    </div>
  );
};

export default Secretaries;
