"use client";

import { ArrowRight, ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { imagePath } from "./assets";
import { navItems } from "./home-data";
import { ArrowButton } from "./SectionPrimitives";

const CONTACT_HREF = "/contact-us";

type NavDropdownLink = {
  label: string;
  href: string;
  /** Opens in a new tab with an external-link icon. */
  external?: boolean;
  /** Rendered as a plain <a> (full page load), e.g. for routes served outside Next.js. */
  plain?: boolean;
};

const softwareLinks: NavDropdownLink[] = [
  { label: "Fleet Management", href: "/software-solutions" },
  { label: "ACS", href: "/software-solutions/material-orchestration-system" },
  { label: "Pallet Buffer", href: "/software-solutions/pallet-buffer" },
  { label: "simstudio", href: "/software-solutions/fleet-simulator" },
];

const companyLinks: NavDropdownLink[] = [
  { label: "About us", href: "/about" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Blog", href: "/blog", plain: true },
  { label: "Career", href: "https://career.anscer.com/jobs/Careers", external: true },
];

const companyMobileLinks: NavDropdownLink[] = [
  ...companyLinks.slice(0, 3),
  { label: "Careers", href: "https://career.anscer.com/jobs/Careers", external: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [robotsOpen, setRobotsOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const navHref = (item: string) => {
    if (item === "Home") return "/";
    if (item === "Software") return "/software-solutions";
    if (item === "Company") return "/about";
    return `/#${item.toLowerCase()}`;
  };
  const navActive = (item: string) => {
    if (item === "Home") return pathname === "/";
    if (item === "Software") return pathname.startsWith("/software-solutions");
    if (item === "Company")
      return (
        pathname.startsWith("/about") || pathname.startsWith("/newsroom")
      );
    return false;
  };
  const isRobotsActive = [
    "/products",
    "/psr-trail"
  ].some((path) => pathname === path || pathname.startsWith(`${path}/`));

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#e5e5e5]/95 backdrop-blur-xl mobile-navbar-bg">
      <div className="site-container flex h-[60px] items-center justify-between mobile-navbar-container">
        <Link href="/" aria-label="ANSCER Robotics home" onClick={closeMenu}>
          <Image
            src={`${imagePath}Anscer-logo-final-dark.png`}
            alt="ANSCER Robotics"
            width={120}
            height={32}
            priority
          />
        </Link>
        <div className="hidden items-center gap-[40px] lg:flex">
          <nav className="flex items-center gap-[40px] text-sm md:text-[clamp(14px,0.7vw,22px)] 3xl:text-[clamp(16px,0.8vw,24px)] font-normal text-[#2f2f2f]">
            {navItems.map((item) => {
              if (item === "Robots") {
                return <RobotsDropdown key={pathname} active={isRobotsActive} />;
              }
              if (item === "Software" || item === "Company") {
                return (
                  <NavDropdown
                    key={item}
                    label={item}
                    active={navActive(item)}
                    links={item === "Software" ? softwareLinks : companyLinks}
                  />
                );
              }
              return (
                <Link
                  key={item}
                  className={`relative flex h-[60px] font-montserrat items-center cursor-pointer transition-colors duration-200 hover:text-[#005ead] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-[#005ead] after:transition-transform after:duration-200 after:origin-bottom after:scale-x-0 hover:after:scale-x-100 ${navActive(item)
                    ? "font-bold text-[#005ead]"
                    : "text-[#2f2f2f]"
                    }`}
                  href={navHref(item)}
                >
                  {item}
                </Link>
              );
            })}
          </nav>
          <ArrowButton


          >
            Contact us
          </ArrowButton>
        </div>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-sm text-[#011f40] transition hover:bg-white/70 lg:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-6" />
          ) : (
            <Menu aria-hidden="true" className="size-6" />
          )}
        </button>
      </div>
      <div
        id="mobile-navigation"
        className={`absolute inset-x-0 top-full overflow-hidden border-t border-black/5 bg-[#e5e5e5]/98 shadow-[0_18px_38px_rgba(1,31,64,.16)] transition-[max-height,opacity] duration-300 lg:hidden ${menuOpen
          ? "max-h-[calc(100vh-56px)] opacity-100"
          : "max-h-0 opacity-0"
          }`}
      >
        <div className="site-container max-h-[calc(100vh-60px)] overflow-y-auto py-5">
          <nav className="flex flex-col text-base font-normal text-[#011f40]">
            {navItems.map((item) => {
              if (item === "Robots") {
                return (
                  <div key={item} className="border-b border-[#cfd7df] py-1">
                    <button
                      type="button"
                      className={`cursor-pointer flex min-h-12 w-full items-center justify-between text-left ${isRobotsActive
                        ? "font-bold text-[#005ead]"
                        : "text-[#011f40]"
                        }`}
                      aria-expanded={robotsOpen}
                      onClick={() => setRobotsOpen((open) => !open)}
                    >
                      Robots
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-5 transition-transform ${robotsOpen ? "rotate-180" : ""}`}
                        strokeWidth={2}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${robotsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-4 pt-2">
                          <ArrowButton
                            as={Link}
                            href="/products"
                            onClick={closeMenu}
                            variant="ghost"
                            className="text-[16px] gap-3 text-[#011f40] hover:underline px-0 h-auto font-bold"
                          >
                            Robot Overview
                          </ArrowButton>
                          <p className="mt-2 max-w-[310px] text-[10px] leading-5 text-[#657382]">
                            Explore ANSCER&apos;s robotic platforms for flexible
                            industrial automation
                          </p>
                          <p className="mt-5 text-[10px] font-medium uppercase tracking-wide text-[#8b96a3]">
                            Robot Series
                          </p>
                          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4 text-sm font-medium">
                            {[
                              ["AR Series", "/products/ar"],
                              ["PSR Series", "/products/psr"],
                              ["AGV Series", "/products/agv"],
                              ["TRail", "/psr-trail"]
                            ].map(([series, href]) => (
                              <Link
                                key={series}
                                className="cursor-pointer transition hover:text-[#005ead]"
                                href={href}
                                onClick={closeMenu}
                              >
                                {series}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              if (item === "Software" || item === "Company") {
                return (
                  <MobileNavSection
                    key={item}
                    label={item}
                    active={navActive(item)}
                    open={openMobileSection === item}
                    onToggle={() =>
                      setOpenMobileSection((current) => (current === item ? null : item))
                    }
                    links={item === "Software" ? softwareLinks : companyMobileLinks}
                    onNavigate={closeMenu}
                  />
                );
              }
              return (
                <Link
                  key={item}
                  className={`cursor-pointer flex min-h-12 items-center border-b border-[#cfd7df] transition hover:text-[#005ead] ${navActive(item) ? "font-bold text-[#005ead]" : ""
                    }`}
                  href={navHref(item)}
                  onClick={closeMenu}
                >
                  {item}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5">
            <ArrowButton
              target={CONTACT_HREF}
              onClick={closeMenu}
              className="h-12 w-full justify-center"
            >
              Contact us
            </ArrowButton>
          </div>
        </div>
      </div>
    </header>
  );
}

function RobotsDropdown({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside the dropdown
  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[60px] items-center"
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/products"
        onMouseEnter={() => setOpen(true)}
        onClick={() => setOpen((o) => !o)}
        className={`relative cursor-pointer font-montserrat flex h-[60px] items-center gap-1 px-0 transition-colors duration-200 hover:text-[#005ead] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-[#005ead] after:transition-transform after:duration-200 after:origin-bottom after:scale-x-0 hover:after:scale-x-100 ${open || active
          ? "font-bold text-[#005ead] after:scale-x-100"
          : "text-[#2f2f2f]"
          }`}
      >
        Robots
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </Link>
      <div
        className={`absolute left-1/2 top-[60px] z-50 w-[400px] -translate-x-1/2 rounded-xl bg-white shadow-[0_18px_45px_rgba(1,31,64,.22)] transition-[opacity,visibility,transform] duration-200 ${open
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-2"
          }`}
      >
        <div className="p-5 font-montserrat">
          <ArrowButton
            as={Link}
            href="/products"
            onClick={() => setOpen(false)}
            variant="ghost"
            className="text-lg md:text-[clamp(18px,0.9vw,26px)] gap-3 font-bold text-[#011f40] hover:underline underline-offset-4 px-0 h-auto"
          >
            Robot Overview
          </ArrowButton>
          <p className="mt-2 text-[10px] md:text-[clamp(12px,0.6vw,18px)] leading-5 text-[#7b8794]">
            Explore ANSCER&apos;s robotic platforms for flexible industrial
            automation
          </p>
        </div>
        <div className="border-t border-[#e7eaf0] px-5 pb-7 pt-4">
          <p className="text-[10px] md:text-[clamp(12px,0.6vw,18px)] font-medium uppercase tracking-wide text-[#9aa3ad]">
            Robot Series
          </p>
          <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-3 text-sm md:text-[clamp(14px,0.7vw,22px)] font-medium text-[#011f40] font-montserrat">
            <Link
              className="block cursor-pointer rounded-xl p-2 transition-colors hover:bg-[#011f40]/[0.05]"
              href="/products/ar"
              onClick={() => setOpen(false)}
            >
              AR Series
            </Link>
            <Link
              className="block cursor-pointer rounded-xl p-2 transition-colors hover:bg-[#011f40]/[0.05]"
              href="/products/psr"
              onClick={() => setOpen(false)}
            >
              PSR Series
            </Link>
            <Link
              className="block cursor-pointer rounded-xl p-2 transition-colors hover:bg-[#011f40]/[0.05]"
              href="/products/agv"
              onClick={() => setOpen(false)}
            >
              AGV Series
            </Link>
            <Link
              className="block cursor-pointer rounded-xl p-2 transition-colors hover:bg-[#011f40]/[0.05]"
              href="/psr-trail"
              onClick={() => setOpen(false)}
            >
              TRail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropdownLinkItem({
  link,
  className,
  externalClassName,
  onNavigate,
}: {
  link: NavDropdownLink;
  className: string;
  /** Extra classes for external links, which also show an icon. */
  externalClassName: string;
  onNavigate: () => void;
}) {
  if (link.plain) {
    return (
      <a href={link.href} onClick={onNavigate} className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      target={link.external ? "_blank" : undefined}
      onClick={onNavigate}
      className={link.external ? `${className} ${externalClassName}` : className}
    >
      {link.label}
      {link.external && <ExternalLink className="size-4 text-[#011f40]" />}
    </Link>
  );
}

function NavDropdown({
  label,
  active,
  links,
}: {
  label: string;
  active: boolean;
  links: NavDropdownLink[];
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside the dropdown or pressing Escape
  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[60px] items-center"
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onMouseEnter={() => setOpen(true)}
        // Hover already opens it, so a click only opens (never closes) to avoid
        // the menu snapping shut under the cursor. Keyboard users close via Escape.
        onClick={() => setOpen(true)}
        className={`relative font-montserrat cursor-pointer flex h-[60px] items-center gap-1 px-0 transition-colors duration-200 hover:text-[#005ead] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-[#005ead] after:transition-transform after:duration-200 after:origin-bottom after:scale-x-0 hover:after:scale-x-100 ${open || active ? "font-bold text-[#005ead]" : "text-[#2f2f2f]"
          }`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>
      <div
        className={`absolute left-1/2 top-[60px] z-50 w-[220px] -translate-x-1/2 rounded-xl bg-white shadow-[0_18px_45px_rgba(1,31,64,.22)] transition-[opacity,visibility,transform] duration-200 ${open
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-2"
          }`}
      >
        <div className="p-6">
          <p className="mb-4 text-[10px] md:text-[clamp(12px,0.6vw,18px)] font-medium uppercase font-montserrat tracking-wide text-[#9aa3ad]">
            {label}
          </p>
          <div className="flex flex-col text-sm md:text-[clamp(14px,0.7vw,22px)] font-medium text-[#011f40] font-montserrat">
            {links.map((link) => (
              <DropdownLinkItem
                key={link.href}
                link={link}
                onNavigate={() => setOpen(false)}
                className="block cursor-pointer rounded-xl w-full p-2 transition-colors hover:bg-[#011f40]/[0.05]"
                externalClassName="flex justify-between items-center"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNavSection({
  label,
  active,
  open,
  onToggle,
  links,
  onNavigate,
}: {
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  links: NavDropdownLink[];
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-[#cfd7df] py-1">
      <button
        type="button"
        className={`cursor-pointer font-montserrat flex min-h-12 w-full items-center justify-between text-left ${active
          ? "font-bold text-[#005ead]"
          : "text-[#011f40]"
          }`}
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`size-5 transition-transform ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 pt-2 pl-2">
            <p className="mt-2 mb-4 text-[10px] font-montserrat font-medium uppercase tracking-wide text-[#8b96a3]">
              {label}
            </p>
            <div className="flex flex-col gap-4 text-sm font-medium text-[#011f40] font-montserrat">
              {links.map((link) => (
                <DropdownLinkItem
                  key={link.href}
                  link={link}
                  onNavigate={onNavigate}
                  className="cursor-pointer transition hover:text-[#005ead] font-montserrat"
                  externalClassName="flex items-center gap-2"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
