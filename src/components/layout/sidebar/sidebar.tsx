"use client";
import Logo from "@/public/techmaneger-logo.svg";
import { ArrowLeft, SquareArrowRightExit } from "lucide-react";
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
            className={`text-foreground origin-left font-medium text-2xl duration-300 ${!open && "scale-0"}`}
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
                <Link href={menu.route} className="flex">
                  <span className="mr-2 ">{menu.icon}</span>
                  <h3
                    className={` origin-left text-sm duration-300 ${!open && "scale-0"}`}
                  >
                    {menu.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="border-t mt-16 pt-4">
          <div className="flex items-center gap-x-4 p-2">
            {/* Avatar */}
            <div className="bg-primary w-9 h-9 shrink-0 flex items-center justify-center rounded-full">
              <span className="text-sm">JS</span>
            </div>

            {/* Informações e Logout */}
            <div
              className={`flex items-center justify-between overflow-hidden whitespace-nowrap transition-all duration-300 ${
                open ? "flex-1 opacity-100" : "w-0 opacity-0"
              }`}
            >
              <div className="flex flex-col min-w-0">
                <h3 className="text-sm font-light">João da Silva</h3>
                <span className="text-[10px]">Administrador</span>
              </div>

              <SquareArrowRightExit className="cursor-pointer shrink-0 ml-2 hover:text-rose-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
