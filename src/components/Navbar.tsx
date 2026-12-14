"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Now", href: "/#now", sectionId: "now" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Log", href: "/log" },
  { label: "Links", href: "/#links", sectionId: "links" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("/");

  useEffect(() => {
    if (pathname === "/log") {
      setActiveHref("/log");
      return;
    }

    const sectionIds = ["now", "projects", "links"];

    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveHref("/");
        return;
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveHref("/#links");
        return;
      }

      let current = "/";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = `/#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-[8px]">
      <div className="max-w-[760px] mx-auto px-[16px] sm:px-[30px]">
        <div className="py-[16px] flex items-center justify-center">
          <nav className="flex items-center justify-center gap-[6px]" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive =
                pathname === "/log"
                  ? link.href === "/log"
                  : activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`px-[14px] py-[6px] rounded-[8px] text-body-sm transition-colors duration-150 ${
                    isActive
                      ? "bg-surface text-primary"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="h-px bg-[#eeeeee]" />
      </div>
    </header>
  );
};
