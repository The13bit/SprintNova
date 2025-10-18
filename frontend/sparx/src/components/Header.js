"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";

export default function Navbar() {
  const [state, setState] = React.useState(false);

  const menus = [
    { title: "Home", path: "/" },
    // { title: "Register", path: "/your-path" },
    { title: "Points Table", path: "/Points" },
    { title: "Secretaries", path: "/#secretaries" },
    { title: "Admin", path: "/#admin" },
    { title: "Schedule", path: "/schedule" },
    {
      title: "Winners Phase 1",
      path: "/phase1Winners",
    },
    {
      title: "Winners Phase 2",
      path: "/phase2Winners",
    },
    {
      title:"Register",
      path:"/Register"
    }
    // { title: "Schedule", path: "/your-path" },
    // { title: "Winners", path: "/your-path" },
    // { title: "Gallery", path: "/your-path" },
  ];

  return (
    <nav className="hed w-full  md:border-0 absolute top-0 z-50   bg-black md:bg-transparent sticky">
      <div className="items-center px-4 max-w-screen-xl mx-auto md:flex md:px-8">
        <div className="flex items-center justify-between py-3 md:py-5 md:block">
          <Link href="/" className="flex gap-3">
           
            <h1 className="logoh1 text-3xl font-bold sparks-grad">
              <span className="inline-block">SPARX</span>
            </h1>
          </Link>
          <div className=" md:hidden">
            <button
              className="text-[#c0b2a9] outline-none p-2 rounded-md  "
              onClick={() => setState(!state)}
            >
              <Menu className="invert " />
            </button>
          </div>
        </div>
        <div
          className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${
            state ? "block" : "hidden"
          }`}
        >
          <ul className="justify-center items-center space-y-8 md:flex md:space-x-6 md:space-y-0">
            {menus.map((item, idx) => (
              <li
                key={idx}
                className="sparks-grad"
              >
                <Link className="headercontent" href={item.path}>
                  <span className="inline-block">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
