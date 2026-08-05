import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { X, Calendar, ChevronDown, Home as HomeIcon, Briefcase, Users, FolderOpen, Mail, BookOpen, Sun, Moon } from "lucide-react";
import { useForm } from "react-hook-form";
import Button from "./Button";
import Input from "./Input";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="w-9 h-9 rounded-full border border-border-muted bg-surface flex items-center justify-center text-ink-black hover:border-botanical-green hover:text-botanical-green transition-all cursor-pointer shadow-2xs active:scale-90 shrink-0"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
      ) : (
        <Moon className="w-4 h-4 text-slate-700 fill-slate-700/10" />
      )}
    </button>
  );
};

const RollingNavLink = ({ to, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `font-body text-body-md tracking-wide py-1 relative overflow-hidden inline-flex flex-col group h-[26px] ${
          isActive
            ? "text-botanical-green font-bold border-b-2 border-botanical-green pb-0.5"
            : "text-secondary hover:text-ink-black"
        }`
      }
    >
      <span className="relative inline-block transition-transform duration-500 ease-out group-hover:-translate-y-full">
        {children}
      </span>
      <span className="absolute left-0 top-full inline-block transition-transform duration-500 ease-out group-hover:-translate-y-full text-botanical-green font-bold whitespace-nowrap">
        {children}
      </span>
    </NavLink>
  );
};

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();

  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      vertical: "Technology & Software Development",
      message: "",
    }
  });
  const [submitted, setSubmitted] = useState(false);

  // 5 Main Services Categories with descriptions and key children styled as cards
  const servicesData = [
    {
      title: "Technology & Software Development",
      description: "Custom software, SaaS platforms, web apps, and AI/ML integrations.",
      path: "/services/technology",
      children: [
        "Custom Software Development",
        "SaaS Product Development",
        "Web Design & Development",
        "Mobile App Development",
        "Artificial Intelligence & ML"
      ]
    },
    {
      title: "E-Commerce Marketplace Management",
      description: "Storefront setups, product catalog listings, PPC marketing, and inventory ops.",
      path: "/services/ecommerce",
      children: [
        "Marketplace & Account Setup",
        "Seller Account & Store Mgmt",
        "Amazon & Shopify Mgmt",
        "Product Listing & Catalog",
        "E-Commerce PPC & Sales Growth"
      ]
    },
    {
      title: "Digital Marketing & Growth",
      description: "Data-driven SEO optimization, performance marketing, and lead generation.",
      path: "/services/marketing",
      children: [
        "Digital Marketing Strategy",
        "Social Media Management",
        "Performance Marketing",
        "Search Engine Optimization (SEO)",
        "Paid Advertising & Campaigns"
      ]
    },
    {
      title: "Graphic Design & Creative",
      description: "Visual branding systems, UI/UX designs, and marketing creative assets.",
      path: "/services/creative",
      children: [
        "Graphic Design & Art",
        "Branding & Visual Identity",
        "Social Media Creatives",
        "Product Images & Infographics",
        "E-Commerce Storefront Design"
      ]
    },
    {
      title: "Video Editing & Production",
      description: "High-impact short-form reels, corporate explainers, and motion effects.",
      path: "/services/video",
      children: [
        "Professional Video Editing",
        "Reels & Short-Form Content",
        "Product & E-Commerce Videos",
        "Promotional Videos",
        "Motion Graphics & Effects"
      ]
    }
  ];

  const mobileLinks = [
    { label: "Home", mobileLabel: "Home", path: "/", Icon: HomeIcon },
    { label: "About", mobileLabel: "About", path: "/about", Icon: Users },
    { label: "Blogs", mobileLabel: "Blogs", path: "/blogs", Icon: BookOpen },
    { label: "Services", mobileLabel: "Services", path: "/services", Icon: Briefcase },
    { label: "Contact", mobileLabel: "Contact", path: "/contact", Icon: Mail },
  ];

  const onModalSubmit = (data) => {
    const existing = JSON.parse(localStorage.getItem("nexivo_registrations") || "[]");
    const newRecord = {
      id: Date.now().toString(),
      fullName: data.name,
      companyName: "N/A (Modal Quick Inquiry)",
      email: data.email,
      phone: "N/A",
      service: data.vertical,
      budget: "Not Sure",
      description: data.message || "No project message provided",
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      timestamp: Date.now(),
    };
    existing.push(newRecord);
    localStorage.setItem("nexivo_registrations", JSON.stringify(existing));

    setSubmitted(true);
    reset();

    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <>
      {/* ── Top floating pill (shared desktop + mobile) ──────────────────── */}
      <div className="fixed top-0 left-0 w-full z-45 px-4 md:px-6 pt-3 md:pt-4 pointer-events-none">
        <header
          className="pointer-events-auto w-full max-w-container-max mx-auto bg-white/90 backdrop-blur-md border border-border-muted rounded-xl shadow-sm h-12 md:h-14 relative"
          style={{ boxShadow: "0 4px 20px rgba(17,17,17,0.04)" }}
        >
          <div className="flex justify-between items-center px-5 md:px-8 h-full">
            {/* Logo */}
            <Link
              to="/"
              className="flex gap-1 justify-center items-center font-headline text-[15px] md:text-headline-md font-bold text-ink-black hover:opacity-80 transition-opacity shrink-0"
            >
              <img width="50px" src="/nexigo-logo.png" alt="Nexivo Logo" className="rounded-md" />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <RollingNavLink to="/">Home</RollingNavLink>

              <RollingNavLink to="/about">About Us</RollingNavLink>

              <RollingNavLink to="/blogs">Blogs</RollingNavLink>

              <RollingNavLink to="/services">Services</RollingNavLink>

              <RollingNavLink to="/contact">Contact Us</RollingNavLink>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <Link to="/contact">
                <button className="inline-flex items-center justify-center bg-ink-black text-white text-xs font-headline font-bold px-5 py-2 rounded-full hover:bg-botanical-green hover:text-white transition-all duration-300 shadow-2xs active:scale-95 cursor-pointer">
                  Start Your Project
                </button>
              </Link>
            </div>

            {/* Mobile CTA */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <Link to="/contact">
                <button
                  className="inline-flex items-center gap-1.5 bg-ink-black text-white text-[12px] font-bold font-headline px-4 py-2 rounded-full hover:bg-ink-black/90 active:scale-95 transition-all duration-200 cursor-pointer shrink-0 shadow-sm"
                >
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </header>
      </div>

      {/* ── Mobile bottom tab bar ─────────────────────────────────────────── */}
      <nav
        className="md:hidden fixed bottom-4 left-4 right-4 z-45 pointer-events-auto"
        aria-label="Mobile navigation"
      >
        <div
          className="bg-white/95 backdrop-blur-xl border border-border-muted rounded-2xl shadow-md flex items-center justify-around px-2 py-2"
          style={{ boxShadow: "0 4px 20px rgba(17,17,17,0.06)" }}
        >
          {mobileLinks.map(({ label, mobileLabel, path, Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all duration-200 min-w-[44px] ${isActive
                  ? "text-botanical-green"
                  : "text-secondary hover:text-ink-black"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center w-10 h-8 rounded-xl transition-all duration-200 ${isActive
                        ? "bg-botanical-green text-white shadow-sm"
                        : "text-secondary"
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-[10px] font-headline font-semibold tracking-wide transition-colors duration-200 ${isActive ? "text-botanical-green" : "text-secondary"
                      }`}
                  >
                    {mobileLabel}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
