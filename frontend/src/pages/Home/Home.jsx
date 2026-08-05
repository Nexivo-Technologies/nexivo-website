import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../components/Button";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef(null);
  // Open immediately without preloader delay
  const [isLoaderComplete, setIsLoaderComplete] = useState(true);
  const [startReveal, setStartReveal] = useState(true);

  useEffect(() => {
    // Refresh ScrollTrigger after DOM renders to ensure accurate scroll positions
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (!startReveal || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // ── Hero entrance animations ───────────────────────────────────
      gsap.fromTo(
        ".hero-text-anim > *",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", clearProps: "all" }
      );

      gsap.fromTo(
        ".hero-image-anim",
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 1.0, ease: "power3.out", delay: 0.2, clearProps: "all" }
      );

      // ── Bento cards scroll reveal motion ──────────────────────────
      containerRef.current.querySelectorAll(".bento-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // ── Process step cards scroll reveal motion ────────────────────
      containerRef.current.querySelectorAll(".process-card").forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: idx * 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // ── Industry cards scroll reveal motion ────────────────────────
      containerRef.current.querySelectorAll(".industry-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // ── CTA animations ─────────────────────────────────────────────
      const ctaBox = containerRef.current.querySelector(".cta-box");
      if (ctaBox) {
        gsap.fromTo(
          ctaBox,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ctaBox,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Refresh ScrollTrigger so positions are measured immediately
      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [startReveal]);

  return (
    <div ref={containerRef} className="pt-0 bg-background text-ink-black transition-opacity duration-300">
      
      {/* ── Hero Section (Trendy, Eye-Catchy & Dynamic Studio Showcase) ──────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-6 md:px-10 pt-28 md:pt-32 pb-16 overflow-hidden bg-background">
        
        {/* Ambient Glow & High-Tech Grid Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-botanical-green/10 blur-[130px] rounded-full"></div>
          <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#c9922a]/10 blur-[120px] rounded-full"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:28px_28px] opacity-60"></div>
        </div>

        <div className="max-w-container-max mx-auto relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subtext and CTAs */}
          <div className="lg:col-span-7 text-left space-y-5 md:space-y-6 hero-text-anim">
            
            {/* Medium Proportioned Headline */}
            <h1 className="font-headline tracking-tight text-ink-black font-extrabold leading-[1.1] text-3xl sm:text-4xl md:text-5xl lg:text-5xl">
              Turning Ideas Into<br />
              <span className="text-botanical-green relative inline-block mt-1">
                Digital Impact.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-botanical-green/40"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 10"
                >
                  <path
                    d="M0,5 Q25,0 50,5 T100,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                </svg>
              </span>
            </h1>

            {/* Paragraph */}
            <p className="font-body text-base sm:text-lg text-secondary max-w-lg leading-relaxed">
              We help ambitious businesses build, scale, and transform through custom engineering, e-commerce, digital marketing, brand design, and video production — all under one unified studio.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-1">
              <Link to="/contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center bg-ink-black text-white px-7 py-3 rounded-full font-headline font-bold text-sm hover:bg-botanical-green hover:text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  Start Your Project →
                </button>
              </Link>
              <Link
                to="/services"
                className="group w-full sm:w-auto inline-flex items-center justify-center font-headline font-bold rounded-full border border-border-muted text-ink-black bg-white px-7 py-3 text-sm hover:border-botanical-green hover:bg-surface active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden shadow-2xs"
              >
                Explore Our Services
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

          </div>

          {/* Right Column: Authentic Studio Capability Card Showcase */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end hero-image-anim">
            <div className="relative w-full max-w-[480px] bg-white rounded-3xl p-6 md:p-7 border border-border-muted/80 shadow-xl overflow-hidden group text-left">
              
              {/* Image Preview with Glass Overlay */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-border-muted/50">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000"
                  alt="Nexivo Studio Work Showcase"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-ink-black/20 to-transparent flex items-end p-5">
                  <div>
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-white mb-1.5 border border-white/20">
                      INTEGRATED STUDIO
                    </span>
                    <h4 className="font-headline font-bold text-lg text-white">Digital Strategy & Architecture</h4>
                  </div>
                </div>
              </div>

              {/* Service Disciplines List */}
              <div className="space-y-3">
                <span className="font-headline text-[11px] font-bold text-secondary uppercase tracking-widest block">
                  End-To-End Core Disciplines
                </span>

                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { title: "Custom Software & Web Platforms", tag: "Tech" },
                    { title: "E-Commerce Storefront Scaling", tag: "E-Com" },
                    { title: "Performance Digital Growth", tag: "Marketing" },
                    { title: "Brand Systems & UI/UX Design", tag: "Creative" },
                    { title: "Cinematic Video Production", tag: "Media" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 bg-surface rounded-xl border border-border-muted/40 hover:border-botanical-green/30 transition-colors">
                      <span className="font-headline text-xs font-bold text-ink-black">{item.title}</span>
                      <span className="font-headline text-[9px] font-bold uppercase tracking-wider text-botanical-green bg-botanical-green/10 px-2 py-0.5 rounded-md">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ── Services Bento Grid (Alternates to light secondary background) ── */}
      <section
        className="bg-surface py-24 px-6 md:px-10 border-t border-border-muted"
        id="services"
      >
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl text-left space-y-4">
              <h2 className="font-headline text-3xl md:text-4xl font-extrabold uppercase tracking-wider text-ink-black">
                Services
              </h2>
              <p className="font-body text-sm sm:text-base text-secondary leading-relaxed">
                A refined suite of digital capabilities designed to scale strategy, visual systems, and intelligent applications for ambitious businesses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Technology: Large Card */}
            <div className="md:col-span-7 bento-card p-8 flex flex-col justify-between relative overflow-hidden group text-left h-full">
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-botanical-green text-2xl font-light"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                  >
                    terminal
                  </span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-ink-black">
                  Technology
                </h3>
                <p className="font-body text-sm sm:text-base text-secondary max-w-md leading-relaxed">
                  Custom AI automation, intelligent workflows, and software ecosystems that eliminate manual friction. We don't just build code; we build leverage.
                </p>
              </div>
              <div className="mt-8 relative z-10 flex flex-wrap gap-2">
                <span className="px-3.5 py-1 bg-surface border border-border-muted rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-secondary">
                  AI Integration
                </span>
                <span className="px-3.5 py-1 bg-surface border border-border-muted rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-secondary">
                  Custom Web Apps
                </span>
                <span className="px-3.5 py-1 bg-surface border border-border-muted rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-secondary">
                  API Dev
                </span>
              </div>
              <Link
                to="/services#technology"
                className="absolute inset-0 z-30"
                aria-label="Go to Technology page"
              />
            </div>

            {/* Creative Card */}
            <div className="md:col-span-5 bento-card p-8 flex flex-col justify-between relative group text-left h-full">
              <div className="flex gap-6 h-full items-start">
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-botanical-green text-2xl">
                        draw
                      </span>
                    </div>
                    <h3 className="font-headline text-xl md:text-2xl font-bold text-ink-black">
                      Creative
                    </h3>
                    <p className="font-body text-sm text-secondary leading-relaxed">
                      Brand identity systems, typography, and premium web design aesthetics.
                    </p>
                  </div>
                  <div className="text-botanical-green font-bold text-xs flex items-center gap-1 mt-8 group-hover:text-botanical-green-hover transition-colors">
                    Explore{" "}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
                <div className="w-24 h-24 hidden sm:block shrink-0 rounded-lg overflow-hidden border border-border-muted">
                  <img
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600"
                    alt="Creative process display"
                  />
                </div>
              </div>
              <Link
                to="/services#creative"
                className="absolute inset-0 z-30"
                aria-label="Go to Creative page"
              />
            </div>

            {/* E-commerce Card */}
            <div className="md:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-between relative group text-left h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-botanical-green text-2xl">
                    shopping_cart
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold text-ink-black">
                  E-commerce
                </h3>
                <p className="font-body text-sm text-secondary leading-relaxed">
                  Conversion-first online ordering systems and storefront layouts.
                </p>
              </div>
              <div className="text-botanical-green font-bold text-xs flex items-center gap-1 mt-8 group-hover:text-botanical-green-hover transition-colors">
                Explore{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
              <Link
                to="/services#ecommerce"
                className="absolute inset-0 z-30"
                aria-label="Go to E-commerce page"
              />
            </div>

            {/* Marketing Card */}
            <div className="md:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-between relative group text-left h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-botanical-green text-2xl">
                    campaign
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold text-ink-black">
                  Marketing
                </h3>
                <p className="font-body text-sm text-secondary leading-relaxed">
                  Performance driven strategies for modern digital brands.
                </p>
              </div>
              <div className="text-botanical-green font-bold text-xs flex items-center gap-1 mt-8 group-hover:text-botanical-green-hover transition-colors">
                Explore{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
              <Link
                to="/services#marketing"
                className="absolute inset-0 z-30"
                aria-label="Go to Marketing page"
              />
            </div>

            {/* Video Card */}
            <div className="md:col-span-4 bento-card p-6 md:p-8 flex flex-col justify-between relative group text-left h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-botanical-green text-2xl">
                    movie
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold text-ink-black">
                  Video
                </h3>
                <p className="font-body text-sm text-secondary leading-relaxed">
                  Intelligent AI media assets and high-end video production for storytelling.
                </p>
              </div>
              <div className="text-botanical-green font-bold text-xs flex items-center gap-1 mt-8 group-hover:text-botanical-green-hover transition-colors">
                Explore{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
              <Link
                to="/services#video"
                className="absolute inset-0 z-30"
                aria-label="Go to Video page"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── How We Work Section (Alternates to warm primary background) ── */}
      <section className="py-24 px-6 md:px-10 bg-background text-left border-t border-border-muted" id="workflow">
        <div className="max-w-container-max mx-auto">
          <div className="max-w-xl mb-16 space-y-4">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-botanical-green/25 bg-botanical-green/5 text-botanical-green font-headline text-[11px] font-bold uppercase tracking-widest">
              Our Process
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-ink-black uppercase tracking-wider">
              From Idea to Impact
            </h2>
            <p className="font-body text-sm sm:text-base text-secondary leading-relaxed">
              Our systematic methodology ensures your vision translates seamlessly into robust, production-grade solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: "01", step: "Discover", desc: "We understand your business, goals, audience, challenges, and requirements." },
              { num: "02", step: "Strategize", desc: "We define the right approach, scope, technology, and execution roadmap." },
              { num: "03", step: "Create", desc: "Our team designs, develops, manages, and executes the solution." },
              { num: "04", step: "Launch", desc: "We test, refine, and deliver a polished, market-ready outcome." },
              { num: "05", step: "Grow", desc: "We continuously support, optimize, and help your business scale." }
            ].map((item, idx) => (
              <div key={idx} className="process-card space-y-6 p-6 rounded-xl border border-border-muted bg-white hover:border-botanical-green hover:shadow-md transition-all duration-300 text-left group">
                <div className="flex justify-between items-center">
                  <span className="font-headline text-2xl font-extrabold text-botanical-green/25 group-hover:text-botanical-green transition-colors duration-300">
                    {item.num}
                  </span>
                  <span className="material-symbols-outlined text-botanical-green text-lg opacity-0 group-hover:opacity-100 transition-all duration-300">
                    arrow_right_alt
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-headline text-lg font-bold text-ink-black">{item.step}</h3>
                  <p className="font-body text-xs sm:text-sm text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries Section (Alternates to light secondary background) ── */}
      <section className="py-24 px-6 md:px-10 bg-surface border-t border-border-muted text-left" id="industries">
        <div className="max-w-container-max mx-auto">
          <div className="max-w-xl mb-16 space-y-4">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-botanical-green/25 bg-botanical-green/5 text-botanical-green font-headline text-[11px] font-bold uppercase tracking-widest">
              Our Reach
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-ink-black uppercase tracking-wider">
              Solutions Across Industries
            </h2>
            <p className="font-body text-sm sm:text-base text-secondary leading-relaxed">
              Empowering businesses across diverse domains with custom digital products, scalability, and strategic growth.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "E-Commerce & Retail", icon: "shopping_bag" },
              { name: "Startups & SaaS", icon: "rocket_launch" },
              { name: "Healthcare & Wellness", icon: "medical_services" },
              { name: "Education", icon: "school" },
              { name: "Professional Services", icon: "work" },
              { name: "Consumer Brands", icon: "sell" },
              { name: "Technology Companies", icon: "memory" },
              { name: "Manufacturing & Enterprises", icon: "factory" },
            ].map((industry, index) => (
              <div
                key={index}
                className="industry-card bg-white p-6 md:p-8 rounded-xl border border-border-muted flex flex-col justify-between h-40 hover:border-botanical-green hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-botanical-green/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-botanical-green text-xl">
                    {industry.icon}
                  </span>
                </div>
                <h3 className="font-headline text-sm sm:text-base font-bold text-ink-black leading-snug">
                  {industry.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section (Redesigned: Clean and Spacious) ────────────────── */}
      <section className="bg-background py-24 px-6 md:px-10 border-t border-border-muted relative overflow-hidden text-center text-ink-black">
        <div className="max-w-container-max mx-auto relative z-10">
          <div className="max-w-3xl mx-auto space-y-8 cta-box">
            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl text-ink-black font-extrabold leading-tight">
              Have an Idea? <br />
              <span className="text-botanical-green relative inline-block mt-2">
                Let’s Turn It Into Impact.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2 text-botanical-green/20"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 10"
                >
                  <path
                    d="M0,5 Q25,0 50,5 T100,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </h2>
            <p className="font-body text-sm sm:text-base md:text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Whether you’re building a new digital product, growing an e-commerce business, strengthening your online presence, or creating a powerful brand experience — Nexivo Solutions is ready to help.
            </p>
            <div className="pt-4">
              <Link to="/contact">
                <Button variant="primary" className="px-10 py-4 text-base">
                  Start Your Project →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
