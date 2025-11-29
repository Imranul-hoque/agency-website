"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Logo from "./logo";
import { Navbars } from "@/constants";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    const handleScrolled = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScrolled);

    return () => {
      window.removeEventListener("scroll", handleScrolled);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, filter: "blur(20px)" }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        width: isScrolled ? "90%" : "100%",
      }}
      transition={{
        duration: 0.5,
        type: "tween",
      }}
      className={cn(
        "z-50 rounded-md w-full m-auto fixed top-0 left-0 right-0 bg-slate-950",
        isScrolled && "shadow-lg shadow-neutral-900"
      )}
    >
      <div className="px-4 md:px-6 lg:px-8 w-full flex items-center justify-between h-18">
        <Logo />
        <div className="flex items-center gap-x-4">
          <div className="flex items-center gap-x-3">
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

          <Button
            className="bg-linear-to-br from-pink-500 to-purple-500"
            variant={"ghost"}
          >
            Get Started
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;
