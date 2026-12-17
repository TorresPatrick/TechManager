"use client";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mode, setMode] = useState(true);
  return (
    <div className="bg-card w-full h-12 p-2 ">
      <div className="flex items-center justify-between gap-4 w-full ">
        <div className="flex gap-2 ml-12 p-2 items-center rounded-md bg-sidebar flex-1 min-w-0 max-w-md">
          <Search className="size-4 opacity-20" />
          <p className="text-[10px] opacity-20">
            Buscar por clientes, equipamentos...
          </p>
        </div>
        <div className="flex">
          <button
            onClick={() => setMode(!mode)}
            className="duration-300 hover:text-primary "
          >
            {mode ? (
              <Sun className="text-xl cursor-pointer mr-8" />
            ) : (
              <Moon className="text-xl cursor-pointer mr-8" />
            )}
          </button>
          <div className="">
            <span className="bg-rose-500 text-[8px] rounded-full absolute right-5 w-3 h-3 flex justify-center items-center z-10 border border-background text-black">
              2
            </span>
            <Bell className="relative mr-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
