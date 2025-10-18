"use client";
import Particles, { initParticlesEngine } from "@tsparticles/react";
//import { loadSlim } from "@tsparticles/slim"; 
import Admins from "@/components/Admins";
import Secretaries from "@/components/Secretaries";
import Splash from "@/components/Splash";
import TeamCard from "@/components/TeamCard";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import { Trigger } from "@radix-ui/react-navigation-menu";
import gsap from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  animate,
  motion,
  stagger,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { Instagram, BookOpen } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
gsap.registerPlugin(ScrollTrigger);
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
const title1 = "SHOOT THE SHOT";
const title2 =
  "“Don’t be afraid of failure. This is the way to succeed.” LeBron James";
const page = () => {
  const [isSmall, setisSmall] = useState(false);
  const [init, setInit] = useState(false);

  
  // useEffect(() => {
  //   initParticlesEngine(async (engine) => {
      
  //     await loadSlim(engine);
      
  //   }).then(() => {
  //     setInit(true);
  //   });
  // }, []);
  const heroTitleVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,

      transition: { delay: 0.5, staggerChildren: 0.3 },
    },
  };

  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });
  const x = useTransform(scrollYProgress, [0, 1], ["150%", "0%"]);
  console.log(x);

  const creatOpacity = () => {
    const { scrollYProgress } = useScroll({
      target: targetRef,
      offset: ["start end", "end start"],
    });

    return useTransform(scrollYProgress, [0, 1], [1, 0]);
  };
  const videoOpacity = creatOpacity();

  useIsomorphicLayoutEffect(() => {
    if (window.innerWidth <= 640) {
      setisSmall(true);
    }
    let ctx = gsap.context(() => {
      animate([
        [".Hero-title"],
        [
          ".hero-subt .test",
          { opacity: 1, y: [-100, 0], duration: 0.4 },
          { delay: stagger(0.02) },
        ],
      ]);
    });
    return () => ctx.revert();
  }, []);

  return (
   
    <div className="w-full h-full  ">
      {/* <Splash /> */}
      <img src="/sparx-bg-h.jpg" className="md:w-screen h-screen  fixed top-0 -z-10 "/>
      <motion.video
        className="backvideo fixed top-0  w-screen "
        autoPlay
        loop
        style={{ opacity: videoOpacity }}
      >
        <source src="/video/videoplayback.mp4" type="video/mp4" />
      </motion.video>
      <div className="slidetest w-full h-screen flex-col  flex justify-center items-center overflow-x-hidden">
        <div className="flex flex-col justify-center items-center text-white z-20 p-6 mt-7">
          <div className="flex gap-6 overflow-hidden flex-col ">
            <motion.h1
              className=" Hero-title sparks-grad  font-bold mb-4 text-center "
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
            >
              <Image
                src="/sparks-logo-preview.png"
                width={512}
                height={512}/
              >
            </motion.h1>
            <div>
              <motion.h1
                className="Hero-title  sparks-grad  font-bold mb-4 text-center  "
                style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
                variants={heroTitleVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.span
                  className="text-xl "
                  variants={{
                    hidden: { y: -100, opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                    },
                  }}
                >
                  2024-25
                </motion.span>
              </motion.h1>
            </div>
          </div>

          <h1 className="hero-subt text-white overflow-hidden text-center  ">
            {!isSmall
              ? title1.split(" ").map((letter, index) => {
                  return letter
                    .split("")
                    .map((l, i) => (
                      <span key={i} className="test inline-block text-6xl  ">
                        {l}
                      </span>
                    ))
                    .concat(
                      <span
                        key={`space-${index}`}
                        className="test inline-block text-6xl  "
                      >
                        &nbsp;
                      </span>
                    );
                })
              : title1.split(" ").map((letter, index) => {
                  return letter
                    .split("")
                    .map((l, i) => (
                      <span
                        key={i}
                        className="test inline-block text-6xl font-black "
                      >
                        {l}
                      </span>
                    ))
                    .concat(<br />);
                })}
          </h1>

          {/* <p className="text-[#c0b2a9] text-2xl text-center">
            {title2.split(" ").map((letter, index) => {
              return letter
                .split("")
                .map((l, i) => (
                  <span key={i} className="lebr inline-block">
                    {l}
                  </span>
                ))
                .concat(
                  <span key={`space-${index}`} className="lebr inline-block">
                    &nbsp;
                  </span>
                );
            })}
          </p> */}
          <div className="hero-logo">
            <div className="logo fixed right-0   bottom-0  space-x-4 p-6">
              <Link href={"https://www.instagram.com/xie.sparx/"}>
                <InstagramLogoIcon className="fill-[#c0b2a9] w-12 h-12" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <section ref={targetRef} className="  h-[300vh]">
        <div className="sticky top-0 flex flex-col items-center overflow-hidden ">
          <motion.div
            style={{ x }}
            className="team-sec  text-center h-screen p-5 flex items-center justify-center my-9  "
          >
            <h1 className=" text-6xl sm:text-8xl  font-black sparks-grad">
              Team SPARX 2024-2025
            </h1>
          </motion.div>
        </div>
      </section>

      <Secretaries />

      <Admins />
    </div>
  );
};

export default page;
