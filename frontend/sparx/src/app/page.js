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
   <></>
  );
};

export default page;
