import React, { useLayoutEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../../../components/Button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Ecommerce = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance stagger ────────────────────────────────────────
      gsap.from(".hero-content > *", {
        opacity: 0,
        y: 40,
        filter: "blur(8px)",
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.1,
      });

      // ── Service cards — per element ──────────────────────────────────
      containerRef.current.querySelectorAll(".bento-card, .card-hover").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        });
      });

      // ── Blueprint items ──────────────────────────────────────────────
      containerRef.current.querySelectorAll(".blueprint-item").forEach((item, i) => {
        gsap.from(item, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-20 bg-warm-bg min-h-screen text-left relative selection:bg-botanical-green/30">
      
      {/* ── Background Grid & Gradients (SaaS Vibe) ───────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-[100vh]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[600px] bg-botanical-green/5 blur-[120px] rounded-full pointer-events-none"></div>
      </div>

      {/* ── Hero Section ───────────────────────────── */}
      <header className="relative z-10 overflow-hidden border-b border-border-muted/50 pb-16 md:pb-24 pt-10 md:pt-16">
        <div className="max-w-container-max mx-auto px-mobile-margin text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-8 hero-content">
            
            {/* Breadcrumb pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface border border-border-muted/60 rounded-full shadow-sm backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-botanical-green" />
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Services / E-Commerce</span>
            </div>

            {/* H1 */}
            <h1 className="font-headline font-extrabold text-ink-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Everything You Need<br />
              to <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">Build and Grow</span><br />
              Your Store.
            </h1>

            {/* Subtext */}
            <p className="font-body text-body-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              From marketplace setup and daily operations to advertising, content, and analytics — we help brands manage and scale their entire online selling ecosystem.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/contact">
                <button className="bg-ink-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-ink-black/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Grow Your Store →
                </button>
              </a>
              <a href="#ecom-services" className="px-8 py-4 rounded-full font-bold text-sm text-ink-black border border-border-muted/80 hover:bg-surface/50 hover:border-botanical-green/50 transition-all flex items-center gap-2 group backdrop-blur-sm">
                View Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
          </div>
        </div>

        {/* Capability marquee strip */}
        <div className="mt-20 py-5 bg-surface/50 backdrop-blur-sm border-y border-border-muted/30 overflow-hidden hero-content">
          <div className="flex gap-12 items-center animate-marquee whitespace-nowrap w-max">
            {[
              "Amazon Management", "Flipkart Seller", "Meesho Store", "Shopify Setup",
              "Product Listings", "Catalog Management", "PPC Campaigns", "A+ Content",
              "Inventory Ops", "Sales Analytics", "Brand Registry", "Review Management",
              "Amazon Management", "Flipkart Seller", "Meesho Store", "Shopify Setup",
              "Product Listings", "Catalog Management", "PPC Campaigns", "A+ Content",
              "Inventory Ops", "Sales Analytics", "Brand Registry", "Review Management",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-headline text-[11px] font-bold text-secondary uppercase tracking-[0.15em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-botanical-green/60 inline-block shrink-0 shadow-[0_0_8px_rgba(200,155,60,0.5)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* E-Commerce Solutions Bento Grid */}
      <section id="ecom-services" className="relative py-16 md:py-28 bg-surface-container-high text-left z-10">
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Core Marketplace.</h2>
              <p className="text-secondary font-body text-lg leading-relaxed">
                Comprehensive solutions to dominate key online sales platforms through optimization and smart operations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Amazon, Flipkart, Meesho & Shopify Management */}
            <div className="md:col-span-8 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-botanical-green/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-14 h-14 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-3xl text-ink-black">local_shipping</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold text-ink-black tracking-tight">Multi-Channel Management</h3>
                </div>
                <p className="text-secondary font-body text-base mb-8 max-w-xl leading-relaxed">
                  Comprehensive A-to-Z channel oversight including catalog syncing, inventory alignment, logistics coordination, and multi-channel operations management to dominate key online sales platforms.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                <div className="bg-surface/80 backdrop-blur-sm p-5 text-center rounded-2xl border border-border-muted/50 shadow-sm">
                  <span className="block font-headline font-bold text-botanical-green text-2xl mb-1">99%</span>
                  <span className="text-[10px] uppercase tracking-widest font-headline font-bold text-secondary/80">OOS Prevention</span>
                </div>
                <div className="bg-surface/80 backdrop-blur-sm p-5 text-center rounded-2xl border border-border-muted/50 shadow-sm">
                  <span className="block font-headline font-bold text-botanical-green text-2xl mb-1">3x</span>
                  <span className="text-[10px] uppercase tracking-widest font-headline font-bold text-secondary/80">Avg. ROAS</span>
                </div>
              </div>
            </div>

            {/* Marketplace & Seller Account Setup */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm mb-6">
                    <span className="material-symbols-outlined text-2xl text-ink-black">storefront</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Account Setup</h3>
                  <p className="text-secondary font-body text-sm leading-relaxed">
                    Complete account creation, brand registry applications, tax profiles, and catalog configurations on top e-commerce platforms.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-[0.03] text-ink-black pointer-events-none group-hover:scale-110 transition-transform duration-700">
                <span className="material-symbols-outlined text-[160px]">storefront</span>
              </div>
            </div>

            {/* Seller Account & Store Management */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-botanical-green/5 rounded-full blur-[40px] group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-2xl text-ink-black">manage_accounts</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Store Management</h3>
                <p className="text-secondary font-body text-sm leading-relaxed">
                  Daily store operations, promotion planning, feedback monitoring, and compliance management.
                </p>
              </div>
              <div className="mt-8 flex gap-3 relative z-10">
                <span className="px-3 py-1.5 bg-surface border border-border-muted/50 text-secondary text-[10px] font-bold tracking-widest rounded-full uppercase font-headline">
                  OPERATIONS
                </span>
                <span className="px-3 py-1.5 bg-surface border border-border-muted/50 text-secondary text-[10px] font-bold tracking-widest rounded-full uppercase font-headline">
                  COMPLIANCE
                </span>
              </div>
            </div>

            {/* Product Listing & Catalog Management */}
            <div className="md:col-span-8 group bg-ink-black text-white p-10 bento-card flex flex-col md:flex-row items-center justify-between overflow-hidden rounded-3xl hover:shadow-xl transition-all duration-500 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,155,60,0.15),transparent_60%)]"></div>
              <div className="md:w-1/2 space-y-5 relative z-10">
                <h3 className="font-headline text-2xl font-bold text-surface tracking-tight">Product Listing &amp; Catalog Management</h3>
                <p className="text-surface/70 font-body text-sm leading-relaxed">
                  Organizing complex parent-child variations, creating clean item descriptions, mapping keywords, and optimizing catalog schemas for visibility.
                </p>
              </div>
              <div className="hidden md:flex md:w-1/2 pl-10 w-full flex-col space-y-4 relative z-10">
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-botanical-green to-[#9a762b] w-3/4 rounded-full"></div>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-botanical-green to-[#9a762b] w-1/2 rounded-full"></div>
                </div>
                <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-botanical-green to-[#9a762b] w-5/6 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Secondary Services Grid */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {[
                { title: "Inventory & Orders", desc: "Automated warehouse links and replenishment audits.", icon: "inventory" },
                { title: "Account Health", desc: "Fulfillment rate monitoring and policy audits.", icon: "gavel" },
                { title: "PPC & Sales Growth", desc: "Sponsored ads orchestration and budget scaling.", icon: "trending_up" },
                { title: "Content Optimization", desc: "High-conversion copywriting and A+ detail pages.", icon: "edit_note" },
                { title: "Performance Reports", desc: "BI tools linking gross margins and catalog traffic.", icon: "monitoring" },
                { title: "Customer Support", desc: "Message responses and buyer feedback recovery.", icon: "contact_support" },
                { title: "Business Consulting", desc: "D2C scaling guidance and pricing strategies.", icon: "insights" },
              ].map((service, idx) => (
                <div key={idx} className="group p-6 bg-white border border-border-muted/40 rounded-2xl flex gap-5 items-start card-hover hover:border-botanical-green/30 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 bg-surface rounded-xl flex items-center justify-center shrink-0 border border-border-muted/30 group-hover:bg-botanical-green/10 transition-colors">
                    <span className="material-symbols-outlined text-ink-black text-[20px]">{service.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-ink-black mb-1.5 font-headline text-sm tracking-tight">{service.title}</h4>
                    <p className="text-xs text-secondary font-body leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section className="py-20 md:py-32 bg-white relative">
        <div className="max-w-container-max mx-auto px-mobile-margin text-center">
          <h2 className="font-headline text-3xl md:text-5xl mb-16 text-ink-black font-extrabold tracking-tight">The Blueprint.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative text-center max-w-5xl mx-auto">
            <div className="hidden md:block absolute top-[40px] left-[20%] w-[60%] h-px border-t border-dashed border-botanical-green/30 z-0"></div>
            
            <div className="relative z-10 bg-white blueprint-item p-8 rounded-3xl border border-border-muted/30 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <span className="text-2xl font-extrabold text-botanical-green font-headline">01</span>
              </div>
              <h4 className="font-headline text-xl mb-4 text-ink-black font-bold tracking-tight">Audit &amp; Align</h4>
              <p className="text-secondary text-sm leading-relaxed font-body">
                We analyze your current marketplace performance and align it with your overall brand vision.
              </p>
            </div>

            <div className="relative z-10 bg-white blueprint-item p-8 rounded-3xl border border-border-muted/30 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <span className="text-2xl font-extrabold text-botanical-green font-headline">02</span>
              </div>
              <h4 className="font-headline text-xl mb-4 text-ink-black font-bold tracking-tight">Scale &amp; Optimize</h4>
              <p className="text-secondary text-sm leading-relaxed font-body">
                Aggressive listing optimization and PPC scaling to capture high-intent buyers.
              </p>
            </div>

            <div className="relative z-10 bg-white blueprint-item p-8 rounded-3xl border border-border-muted/30 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-20 h-20 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <span className="text-2xl font-extrabold text-botanical-green font-headline">03</span>
              </div>
              <h4 className="font-headline text-xl mb-4 text-ink-black font-bold tracking-tight">Maintain &amp; Grow</h4>
              <p className="text-secondary text-sm leading-relaxed font-body">
                Daily management and strategic pivots based on real-time market data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 md:py-32 bg-botanical-green relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)] pointer-events-none"></div>
        <div className="max-w-container-max mx-auto px-mobile-margin text-center relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl mb-6 text-white font-extrabold tracking-tight">Ready to Build Something Amazing?</h2>
          <p className="font-body text-body-lg text-white/90 mb-12 max-w-xl mx-auto leading-relaxed">
            From websites and branding to AI-powered solutions, let's grow your business together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => { window.location.href = "/contact"; }}
              className="bg-white text-ink-black hover:bg-surface px-8 py-4 font-bold rounded-full text-sm hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg hover:shadow-xl"
            >
              Grow Your E-Commerce Business →
            </button>
            <button
              onClick={() => { window.location.href = "/contact"; }}
              className="border border-white/30 px-8 py-4 font-bold rounded-full text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3 cursor-pointer text-white backdrop-blur-sm"
            >
              Contact Us
            </button>
          </div>
        </div>
        {/* Subtle white accents */}
        <div className="absolute -left-24 -bottom-24 w-96 h-96 border-[3px] border-white/10 rounded-full border-dashed animate-[spin_40s_linear_infinite]"></div>
        <div className="absolute -right-24 -top-24 w-72 h-72 border-[2px] border-white/10 rounded-full border-dashed animate-[spin_30s_linear_infinite_reverse]"></div>
      </section>
    </div>
  );
};

export default Ecommerce;
