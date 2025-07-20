"use client";

import Link from "next/link";
import Image from "next/image";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileSubmenuIndex, setMobileSubmenuIndex] = useState<number | null>(
    null
  );

  const [desktopSubmenuIndex, setDesktopSubmenuIndex] = useState<number | null>(
    null
  );
  const desktopSubmenuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        desktopSubmenuRef.current &&
        !desktopSubmenuRef.current.contains(event.target as Node)
      ) {
        setDesktopSubmenuIndex(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDesktopMouseEnter = (index: number) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDesktopSubmenuIndex(index);
  };

  const handleDesktopMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopSubmenuIndex(null);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const navLinks = [
    { href: "/", label: "Strona główna" },
    { href: "/o-nas", label: "O nas" },
    {
      href: "/oferta",
      label: "Oferta",
      hasSubmenu: true,
      submenuItems: [
        { href: "/dla-stomatologa", label: "Dla stomatologa" },
        { href: "/dla-technika", label: "Dla technika" },
      ],
    },
    { href: "/realizacje", label: "Realizacje" },
    { href: "/kontakt", label: "Kontakt" },
    { href: "/zamowienie", label: "Zamów", isButton: true },
  ];

  const handleMobileSubmenuItemClick = (e: React.MouseEvent, href: string) => {
    e.stopPropagation(); // Prevent event bubbling
    setMobileSubmenuIndex(null);
    setIsMenuOpen(false);
    window.location.href = href;
  };

  return (
    <header className="w-full absolute mt-6 md:mt-9 lg:mt-12 z-40">
      <nav className="max-w-[1504px] mx-auto px-6 md:px-9 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Identestica Logo"
                width={150}
                height={40}
                priority
              />
            </Link>
          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="flex-shrink-0 grow hidden md:flex justify-end items-center gap-[3%] lg:gap-[5%] pt-[14px] ">
            {navLinks.map((link, index) => (
              <div key={link.href} className="relative">
                {link.hasSubmenu ? (
                  <div
                    ref={desktopSubmenuRef}
                    onMouseEnter={() => handleDesktopMouseEnter(index)}
                    onMouseLeave={handleDesktopMouseLeave}
                  >
                    <button
                      onClick={() =>
                        setDesktopSubmenuIndex(
                          desktopSubmenuIndex === index ? null : index
                        )
                      }
                      className="font-quicksand text-white hover:text-primary transition-colors duration-200 flex items-center gap-1"
                    >
                      {link.label}
                      <ChevronDown size={16} />
                    </button>
                    {desktopSubmenuIndex === index && (
                      <div
                        className="absolute top-full left-0 mt-2 bg-white rounded-md shadow-lg py-2 min-w-[180px] z-50"
                        onMouseEnter={() => handleDesktopMouseEnter(index)}
                        onMouseLeave={handleDesktopMouseLeave}
                      >
                        {link.submenuItems?.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block px-4 py-2 text-text hover:text-primary hover:bg-gray-50 transition-colors duration-200 font-quicksand"
                            onClick={() => setDesktopSubmenuIndex(null)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : link.isButton ? (
                  <Link
                    href={link.href}
                    className="bg-primary text-white px-6 py-3 rounded-xl font-quicksand mt-4 cursor-pointer"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    href={link.href}
                    className={`font-quicksand transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-primary"
                        : "text-white hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <button
            className="md:hidden p-2 hover:bg-gray-800 rounded-full transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={28} color="#fff" />
          </button>
        </div>

        <div
          className={`fixed top-0 right-0 h-full w-3/4 sm:w-[60%] bg-white transform transition-transform duration-300 ease-in-out md:hidden ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-6">
            <Image
              className="pb-2"
              src="/logo.png"
              alt="Identestica Logo"
              width={140}
              height={36}
              priority
            />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col gap-4 p-6">
            {navLinks.map((link, index) => (
              <div key={link.href}>
                {link.hasSubmenu ? (
                  <div>
                    <button
                      onClick={() =>
                        setMobileSubmenuIndex(
                          mobileSubmenuIndex === index ? null : index
                        )
                      }
                      className="text-text hover:text-primary transition-colors duration-200 font-quicksand flex items-center gap-1"
                    >
                      {link.label}
                      <ChevronDown size={16} />
                    </button>
                    {mobileSubmenuIndex === index && (
                      <div className="ml-4 mt-2 flex flex-col gap-2">
                        {link.submenuItems?.map((subItem) => (
                          <button
                            key={subItem.href}
                            className="text-left text-text hover:text-primary transition-colors duration-200 font-quicksand"
                            onClick={(e) =>
                              handleMobileSubmenuItemClick(e, subItem.href)
                            }
                          >
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : link.isButton ? (
                  <Link
                    href={link.href}
                    className="text-white bg-primary hover:bg-primary/90 transition-colors duration-200 px-4 py-2 rounded-md font-medium font-quicksand inline-block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    href={link.href}
                    className={`font-quicksand transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-primary"
                        : "text-text hover:text-primary"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
        <div
          className={`fixed inset-y-0 left-0 w-1/4 sm:w-[40%] md:hidden ${
            isMenuOpen ? "block" : "hidden"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
      </nav>
    </header>
  );
}
