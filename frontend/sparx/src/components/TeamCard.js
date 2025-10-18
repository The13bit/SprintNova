"use client";

import Image from "next/image";

import { forwardRef } from "react";
import { BackgroundGradient } from "./ui/background-gradient";

const TeamCard = forwardRef(({ img, name, description }, ref) => {
  return (
    <div className="cards  sm:w-1/2 p-6">
      <BackgroundGradient
        className=" rounded-[22px]  p-4 sm:p-10 bg-zinc-800 dark:bg-zinc-900 flex items-center flex-col"
        animate={false}
      >
        <Image src={img} height="350" width="350" className="object-contain" />
        <p className="text-lg font-bold  sm:text-xl sparks-grad mt-4 mb-2 dark:text-neutral-200">
          {name}
        </p>

        <p className="text-lg font-bold sparks-grad dark:text-neutral-400">
          {description}
        </p>
      </BackgroundGradient>
    </div>
  );
});

export default TeamCard;
