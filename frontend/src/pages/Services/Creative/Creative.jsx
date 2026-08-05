import React, { useLayoutEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../../../components/Button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Creative = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance stagger ──────────────────────────────────────
      gsap.from(".hero-content > *", {
        opacity: 0,
        y: 40,
        filter: "blur(8px)",
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.1,
      });

      // ── Gallery elements ───────────────────────────────────────────
      containerRef.current.querySelectorAll(".gallery-card, .bento-card, .card-hover").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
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
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Services / Creative & Branding</span>
            </div>

            {/* H1 */}
            <h1 className="font-headline font-extrabold text-ink-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Design That Commands<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">Attention.</span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-body-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              We shape identities and build digital experiences that resonate emotionally and visually with your audience, creating memorable brands.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/contact">
                <button className="bg-ink-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-ink-black/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Start a Design Project →
                </button>
              </a>
              <a href="#creative-services" className="px-8 py-4 rounded-full font-bold text-sm text-ink-black border border-border-muted/80 hover:bg-surface/50 hover:border-botanical-green/50 transition-all flex items-center gap-2 group backdrop-blur-sm">
                View Portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
          </div>
        </div>

        {/* Capability marquee strip */}
        <div className="mt-20 py-5 bg-surface/50 backdrop-blur-sm border-y border-border-muted/30 overflow-hidden hero-content">
          <div className="flex gap-12 items-center animate-marquee whitespace-nowrap w-max">
            {[
              "Brand Identity", "Logo Design", "UI/UX Design", "Web Design",
              "Creative Direction", "Packaging Design", "Marketing Collateral", "Typography",
              "Brand Identity", "Logo Design", "UI/UX Design", "Web Design",
              "Creative Direction", "Packaging Design", "Marketing Collateral", "Typography",
              "Brand Identity", "Logo Design", "UI/UX Design", "Web Design",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-headline text-[11px] font-bold text-secondary uppercase tracking-[0.15em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-botanical-green/60 inline-block shrink-0 shadow-[0_0_8px_rgba(200,155,60,0.5)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Asymmetric Gallery Grid */}
      <section id="creative-services" className="relative py-16 md:py-28 bg-surface-container-high text-left z-10">
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Visual Identity & UI.</h2>
              <p className="text-secondary font-body text-lg leading-relaxed">
                Our design framework spans from raw conceptualization and branding to pixel-perfect user interface design.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Brand Identity */}
            <div className="md:col-span-7 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between gallery-card relative overflow-hidden h-[450px]">
              <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <div className="relative z-10 group-hover:text-white transition-colors duration-500">
                <div className="w-14 h-14 bg-surface group-hover:bg-white/10 group-hover:backdrop-blur-md group-hover:border-white/20 border border-border-muted/50 rounded-2xl flex items-center justify-center shadow-sm mb-6 transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl text-ink-black group-hover:text-white transition-colors">fingerprint</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-4">Brand Identity & Strategy</h3>
                <p className="font-body text-base max-w-md leading-relaxed text-secondary group-hover:text-white/80 transition-colors duration-500">
                  Crafting the soul of your business. Logos, typography, color palettes, and comprehensive brand guidelines that tell your story.
                </p>
              </div>
            </div>

            {/* UI/UX Design */}
            <div className="md:col-span-5 group bg-ink-black text-white border border-border-muted/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between gallery-card relative overflow-hidden h-[450px]">
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-botanical-green/20 rounded-full blur-[80px] group-hover:bg-botanical-green/30 transition-colors duration-500"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-3xl text-white">web</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-4">UI/UX Design</h3>
                <p className="font-body text-base max-w-sm leading-relaxed text-surface/80">
                  Intuitive, accessible, and high-converting interfaces for web and mobile applications. Built on atomic design principles.
                </p>
                <div className="mt-auto flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#111111] border border-white/20 flex items-center justify-center"><span className="text-[10px]">Aa</span></span>
                  <span className="w-8 h-8 rounded-full bg-[#C89B3C] border border-white/20"></span>
                  <span className="w-8 h-8 rounded-full bg-[#F5F1EA] border border-white/20"></span>
                </div>
              </div>
            </div>

            {/* Marketing & Collateral */}
            <div className="md:col-span-12 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 gallery-card relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(200,155,60,0.05),transparent_60%)]"></div>
              <div className="md:w-1/2 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-2xl text-ink-black">design_services</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">CREATIVE</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-ink-black tracking-tight mb-4">Marketing Collateral</h3>
                <p className="font-body text-base text-secondary max-w-lg leading-relaxed mb-6">
                  From pitch decks and brochures to social media templates and digital ad creatives. We ensure your brand looks consistent and premium across all touchpoints.
                </p>
                <a href="/contact" className="text-botanical-green font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  Request a portfolio <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="md:w-1/2 w-full flex gap-4 h-64">
                <div className="w-1/2 h-full bg-surface-variant rounded-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-500">
                   <img src="https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=400" className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 transition-all duration-700" alt="Collateral 1"/>
                </div>
                <div className="w-1/2 h-full bg-surface-variant rounded-2xl overflow-hidden mt-8 group-hover:-translate-y-2 transition-transform duration-500 delay-100">
                   <img src="https://images.unsplash.com/photo-1507238692062-5a0245b0a3f6?q=80&w=400" className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 transition-all duration-700" alt="Collateral 2"/>
                </div>
              </div>
            </div>

            {/* Micro Services */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {[
                { title: "Packaging Design", desc: "Physical product packaging that stands out on shelves.", icon: "package" },
                { title: "Illustration & Iconography", desc: "Custom visual assets tailored to your brand voice.", icon: "brush" },
                { title: "Motion Graphics", desc: "Animated logos and UI micro-interactions.", icon: "animation" },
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

      {/* Call to Action */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#F5F1EA_0%,#FFFFFF_100%)] pointer-events-none"></div>
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="bg-surface-variant rounded-[2rem] p-10 md:p-24 relative overflow-hidden text-center border border-border-muted/50 shadow-sm">
            
            <div className="relative z-10">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Let's craft your identity.</h2>
              <p className="font-body text-lg text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
                Whether you're starting from scratch or rebranding, our creative team is ready to bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => { window.location.href = "/contact"; }}
                  className="bg-ink-black text-white hover:bg-ink-black/90 px-8 py-4 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg hover:shadow-xl"
                >
                  Start Your Design Project →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Creative;
