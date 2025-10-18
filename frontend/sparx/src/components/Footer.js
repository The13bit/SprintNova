"use client";
import { InstagramLogoIcon, BookmarkIcon } from "@radix-ui/react-icons";
import { BookOpen } from "lucide-react";
import EmailIcon from "@/public/svg/email";
import Link from "next/link";
const Footer = () => {
  return (
    <div className="ftt w-full   flex justify-center p-6">
      <div className="flex gap-6">
        <Link href={"https://www.instagram.com/xie.sparx/"}>
          <InstagramLogoIcon className="invert w-12 h-12" />
        </Link>

        <BookOpen className="invert w-12 h-12" />
        <EmailIcon className="invert w-12 h-12" />
      </div>
    </div>
  );
};

export default Footer;
