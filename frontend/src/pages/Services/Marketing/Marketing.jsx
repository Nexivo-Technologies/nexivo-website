import React, { useLayoutEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../../../components/Button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Marketing = () => {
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

      // ── Service bento cards — per element ──────────────────────────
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
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Services / Digital Marketing</span>
            </div>

            {/* H1 */}
            <h1 className="font-headline font-extrabold text-ink-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Strategies Built for<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">Measurable Growth.</span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-body-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              We combine creativity, performance marketing, and data to help businesses reach the right audience and turn attention into measurable, lasting results.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/contact">
                <button className="bg-ink-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-ink-black/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Build Your Strategy →
                </button>
              </a>
              <a href="#marketing-services" className="px-8 py-4 rounded-full font-bold text-sm text-ink-black border border-border-muted/80 hover:bg-surface/50 hover:border-botanical-green/50 transition-all flex items-center gap-2 group backdrop-blur-sm">
                View Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
          </div>
        </div>

        {/* Capability marquee strip */}
        <div className="mt-20 py-5 bg-surface/50 backdrop-blur-sm border-y border-border-muted/30 overflow-hidden hero-content">
          <div className="flex gap-12 items-center animate-marquee whitespace-nowrap w-max">
            {[
              "SEO Optimization", "Social Media Mgmt", "Performance Marketing", "Lead Generation",
              "Paid Advertising", "Content Marketing", "Email Campaigns", "Conversion Optimization",
              "Marketing Analytics", "Digital Strategy", "Influencer Marketing", "Growth Consulting",
              "SEO Optimization", "Social Media Mgmt", "Performance Marketing", "Lead Generation",
              "Paid Advertising", "Content Marketing", "Email Campaigns", "Conversion Optimization",
              "Marketing Analytics", "Digital Strategy", "Influencer Marketing", "Growth Consulting",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-headline text-[11px] font-bold text-secondary uppercase tracking-[0.15em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-botanical-green/60 inline-block shrink-0 shadow-[0_0_8px_rgba(200,155,60,0.5)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Bento Grid Services */}
      <section id="marketing-services" className="relative py-16 md:py-28 bg-surface-container-high text-left z-10">
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Growth Architecture.</h2>
              <p className="text-secondary font-body text-lg leading-relaxed">
                Data-backed marketing frameworks that span search, social, and direct channels.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* SEO Strategy */}
            <div className="md:col-span-8 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-botanical-green/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-3xl text-ink-black">query_stats</span>
                  </div>
                  <span className="font-headline text-[10px] font-bold text-secondary border border-border-muted/50 px-4 py-1.5 rounded-full uppercase tracking-widest bg-surface/80 backdrop-blur-sm">
                    Organic Growth
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-ink-black tracking-tight mb-4">Search Engine Optimization (SEO)</h3>
                <p className="font-body text-base text-secondary max-w-lg mb-8 leading-relaxed">
                  Moving beyond keywords. We focus on semantic search, technical site architecture, core web vitals, and structured content clusters to establish search authority.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                <div className="p-5 bg-surface/80 backdrop-blur-sm rounded-2xl border border-border-muted/50 shadow-sm">
                  <span className="block font-bold text-botanical-green font-headline text-xs uppercase tracking-[0.1em] mb-1.5">Technical SEO</span>
                  <span className="text-sm text-secondary font-body">Core Web Vitals &amp; Schema setups</span>
                </div>
                <div className="p-5 bg-surface/80 backdrop-blur-sm rounded-2xl border border-border-muted/50 shadow-sm">
                  <span className="block font-bold text-botanical-green font-headline text-xs uppercase tracking-[0.1em] mb-1.5">Content Authority</span>
                  <span className="text-sm text-secondary font-body">Strategic content clusters &amp; linking</span>
                </div>
              </div>
            </div>

            {/* Performance Marketing */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-botanical-green/5 rounded-full blur-[40px] group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-2xl text-ink-black">ads_click</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Performance Marketing</h3>
                <p className="font-body text-sm text-secondary mb-6 leading-relaxed">
                  Data-backed advertising across Meta, Google Ads, and LinkedIn optimized for ROAS, not just clicks.
                </p>
              </div>
              <ul className="space-y-3 font-body text-sm text-secondary relative z-10 border-t border-border-muted/50 pt-5 mt-auto">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-botanical-green"></div>
                  <span>Dynamic Retargeting</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-botanical-green"></div>
                  <span>A/B Creative Testing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-botanical-green"></div>
                  <span>Funnel Optimization</span>
                </li>
              </ul>
            </div>

            {/* Social Media Management */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-2xl text-ink-black">share_reviews</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Social Media</h3>
                <p className="font-body text-sm text-secondary mb-6 leading-relaxed">
                  Building organic reach and community through strategic storytelling and platform-native content.
                </p>
              </div>
              <div className="w-full h-32 bg-surface/50 rounded-2xl border border-dashed border-border-muted/80 flex items-center justify-center relative z-10 mt-auto">
                <div className="flex gap-2 items-end pb-4">
                  <div className="w-6 h-12 bg-border-muted rounded-sm"></div>
                  <div className="w-6 h-16 bg-botanical-green/60 rounded-sm"></div>
                  <div className="w-6 h-10 bg-border-muted rounded-sm"></div>
                  <div className="w-6 h-20 bg-botanical-green rounded-sm"></div>
                </div>
              </div>
            </div>

            {/* Lead Gen & Campaign Management */}
            <div className="md:col-span-8 group bg-ink-black text-white p-10 bento-card flex flex-col md:flex-row items-center justify-between overflow-hidden rounded-3xl hover:shadow-xl transition-all duration-500 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(200,155,60,0.15),transparent_60%)]"></div>
              <div className="md:w-1/2 flex flex-col justify-between relative z-10">
                <div>
                  <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center shadow-sm shrink-0 mb-6 backdrop-blur-sm">
                    <span className="material-symbols-outlined text-3xl text-white">hub</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold text-surface tracking-tight mb-4">Lead Generation &amp; Campaigns</h3>
                  <p className="font-body text-sm text-surface/70 mb-8 leading-relaxed">
                    CRM integrations, email automation sequences, and multi-channel campaign architectures designed to scale client acquisition.
                  </p>
                </div>
                <button
                  onClick={() => { window.location.href = "/contact"; }}
                  className="border border-white/30 text-white px-6 py-2.5 rounded-full hover:bg-white hover:text-ink-black transition-all cursor-pointer font-bold text-sm self-start bg-transparent backdrop-blur-sm"
                >
                  Let's Discuss →
                </button>
              </div>
              <div className="md:w-1/2 mt-8 md:mt-0 overflow-hidden relative rounded-2xl border border-white/10 group-hover:scale-105 transition-transform duration-700 h-full min-h-[200px]">
                <img
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600"
                  alt="Growth Metrics dashboard"
                />
                <div className="absolute inset-0 bg-ink-black/20 mix-blend-overlay"></div>
              </div>
            </div>

            {/* Secondary Services Grid */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {[
                { title: "Digital Marketing", desc: "Holistic online brand orchestration across all channels.", icon: "language" },
                { title: "Paid Advertising", desc: "Optimized ad budgets, sponsored placements.", icon: "ad_units" },
                { title: "Content Marketing", desc: "High-value blog layouts, copy clusters.", icon: "edit_note" },
                { title: "Conversion Optimization", desc: "Landing page speed, interactive forms analytics.", icon: "ads_click" },
                { title: "Digital Growth Strategy", desc: "Long-term revenue maps, customer journey audits.", icon: "insights" },
                { title: "Marketing Analytics", desc: "Server-side event configs, BI dashboard views.", icon: "monitoring" },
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

      {/* Contact CTA */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#F5F1EA_0%,#FFFFFF_100%)] pointer-events-none"></div>
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="bg-ink-black rounded-[2rem] p-10 md:p-24 relative overflow-hidden text-center border border-ink-black/80 shadow-2xl text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,155,60,0.2),transparent_60%)] pointer-events-none"></div>
            <div className="absolute -bottom-20 -right-20 opacity-5 pointer-events-none text-white">
              <span className="material-symbols-outlined text-[300px]">motion_photos_on</span>
            </div>
            
            <div className="relative z-10">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-white font-extrabold tracking-tight">Ready to scale your impact?</h2>
              <p className="font-body text-lg text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
                Let's discuss how our data-driven growth strategies can integrate with your business goals.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => { window.location.href = "/contact"; }}
                  className="bg-white text-ink-black hover:bg-surface px-8 py-4 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg hover:shadow-xl"
                >
                  Build Your Growth Strategy →
                </button>
                <button
                  onClick={() => { window.location.href = "/contact"; }}
                  className="border border-white/30 text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all cursor-pointer backdrop-blur-sm"
                >
                  Book a Strategy Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Marketing;
