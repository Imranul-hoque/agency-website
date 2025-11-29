"use client";

import { motion } from "motion/react";

import Logo from "../logo";
import { Navbars } from "@/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <div className="py-8 border border-t border-dashed border-pink-300">
      <div className="px-4 md:px-6 lg:px-8 w-full flex items-center justify-between gap-x-2">
        <Logo />
        <div>
          <p className="text-pink-300/80">
            All rights reserved &copy; by Codewithimran
          </p>
        </div>
        <div className="flex items-center gap-x-2">
          {Navbars.map((item, index) => (
            <motion.a
              href={item.href}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
              }}
              initial={{ opacity: 0, y: -20, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              key={index}
              className={cn(
                "cursor-pointer transition duration-300 bg-clip-text text-transparent bg-linear-to-br from-pink-500 to-purple-500 hover:underline underline-offset-4 decoration-pink-500 font-medium text-sm",
                isActive(item.href) && "text-white"
              )}
            >
              {item.name}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
