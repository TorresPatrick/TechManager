"use client";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Header() {
  const { setTheme, resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);
  return (
    <div className=" bg-card w-full h-[clamp(48px,5vw,64px)] p-[clamp(6px,1vw,12px)]">
      <div className="flex items-center justify-between gap-4 w-full ">
        <div className="flex gap-[clamp(6px,0.8vw,12px)] ml-[clamp(12px,2vw,48px)] p-[clamp(6px,1vw,12px)] items-center rounded-md bg-sidebar flex-1 min-w-0 max-w-md border">
          <Search className="size-[clamp(14px,1.3vw,20px)] opacity-20 shrink-0" />
          <p className="text-[clamp(9px,0.8vw,13px)] opacity-20 truncate">
            Buscar por clientes, equipamentos...
          </p>
        </div>
        <div className="flex">
          <button
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="duration-300 hover:text-primary"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="size-[clamp(17px,1.5vw,23px)] cursor-pointer mr-[clamp(12px,2vw,32px)]" />
            ) : (
              <Moon className="size-[clamp(17px,1.5vw,23px)] cursor-pointer mr-[clamp(12px,2vw,32px)]" />
            )}
          </button>
          <div className="">
            <span className="bg-rose-500 text-[8px] rounded-full absolute right-5 w-3 h-3 flex justify-center items-center z-10 border border-background text-black">
              2
            </span>
            <Bell className="relative size-[clamp(17px,1.5vw,23px)] mr-[clamp(6px,1vw,12px)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
