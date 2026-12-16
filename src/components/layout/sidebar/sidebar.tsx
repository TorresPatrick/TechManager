"use client";
import Logo from "@/public/techmaneger-logo.svg";
import { ArrowLeft, House, SquareArrowRightExit } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MenuSidebar } from "@/src/components/layout/sidebar/Menu-sidebar";

export function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex">
      <div
        className={`h-screen bg-sidebar p-5 relative pt-6 ${open ? "w-72" : "w-20"} duration-300`}
      >
        <ArrowLeft
          className={`bg-background text-primary rounded-full text-3xl absolute -right-3 top-9 border border-primary cursor-pointer ${!open && "rotate-180"}`}
          onClick={() => setOpen(!open)}
        />

        {/* Logo */}
        <div
          className={`inline-flex justify-center items-center cursor-pointer mb-6 `}
        >
          <div className="w-9 h-9 mr-2">
            <Image
              src={Logo}
              alt="Logo"
              className={`block float-left  cursor-pointer duration-1000 ${open && "rotate-360"}`}
            />
          </div>

          <h1
            className={`text-white origin-left font-medium text-2xl duration-300 ${!open && "scale-0"}`}
          >
            Tech<span className="text-primary">Maneger</span>
          </h1>
        </div>

        {/* Main */}
        <div>
          <ul>
            {MenuSidebar.map((menu, index) => (
              <li
                key={index}
                className="flex items-center gap-x-4 cursor-pointer p-2 hover:bg-primary hover:rounded-xl"
              >
                <span className="mr-2 ">{menu.icon}</span>
                <h3
                  className={` origin-left text-sm duration-300 ${!open && "scale-0"}`}
                >
                  {menu.title}
                </h3>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
      </div>
    </div>
  );
}
