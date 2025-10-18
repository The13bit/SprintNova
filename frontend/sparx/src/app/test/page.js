"use client";
import gsap from "gsap/all";
import { useEffect } from "react";
const page = () => {
    useEffect(()=>{
        gsap.to(".box",{
            x:1000,
            height:6,
            width:6,
            duration:2,
            delay:1,
            backgroundColor:"blue"
        })
    },[])
    
    return (
        <video className="absolute ">
      <source src="/video/videoplayback.mp4" type="video/mp4" />
    </video>
    );
}

export default page;