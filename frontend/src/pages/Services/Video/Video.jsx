import React, { useLayoutEffect, useRef } from "react";
import { ArrowRight, Sparkles, PlayCircle, Film } from "lucide-react";
import Button from "../../../components/Button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Video = () => {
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

      // ── Service cards — per element ──────────────────────────────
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
    <div ref={containerRef} className="pt-20 bg-ink-black min-h-screen text-left relative selection:bg-botanical-green/30 text-white">
      
      {/* ── Background Grid & Gradients (Dark SaaS Vibe) ──────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-[100vh]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[600px] bg-botanical-green/10 blur-[120px] rounded-full pointer-events-none"></div>
      </div>

      {/* ── Hero Section ───────────────────────────── */}
      <header className="relative z-10 overflow-hidden border-b border-white/10 pb-16 md:pb-24 pt-10 md:pt-16">
        <div className="max-w-container-max mx-auto px-mobile-margin text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-8 hero-content">
            
            {/* Breadcrumb pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full shadow-sm backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-botanical-green" />
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Services / Video Production</span>
            </div>

            {/* H1 */}
            <h1 className="font-headline font-extrabold text-white leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Stories in <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">Motion.</span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-body-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
              From commercial shoots to dynamic 3D motion graphics, we produce high-fidelity video content designed to captivate and convert.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/contact">
                <button className="bg-white text-ink-black px-8 py-4 rounded-full font-bold text-sm hover:bg-surface transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex items-center gap-2">
                  <PlayCircle className="w-4 h-4" /> View Showreel
                </button>
              </a>
              <a href="#video-services" className="px-8 py-4 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/5 hover:border-botanical-green/50 transition-all flex items-center gap-2 group backdrop-blur-sm">
                Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
          </div>
        </div>

        {/* Capability marquee strip */}
        <div className="mt-20 py-5 bg-white/5 backdrop-blur-md border-y border-white/10 overflow-hidden hero-content">
          <div className="flex gap-12 items-center animate-marquee whitespace-nowrap w-max">
            {[
              "Commercial Video", "3D Animation", "Motion Graphics", "Corporate Films",
              "Product Demos", "Social Media Reels", "Post-Production", "VFX & Compositing",
              "Commercial Video", "3D Animation", "Motion Graphics", "Corporate Films",
              "Product Demos", "Social Media Reels", "Post-Production", "VFX & Compositing",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-headline text-[11px] font-bold text-white/60 uppercase tracking-[0.15em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-botanical-green/80 inline-block shrink-0 shadow-[0_0_8px_rgba(200,155,60,0.8)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Services Grid (Dark Mode) */}
      <section id="video-services" className="relative py-16 md:py-28 text-left z-10 bg-[#0a0a0a]">
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-white font-extrabold tracking-tight">Cinematic Scale.</h2>
              <p className="text-white/60 font-body text-lg leading-relaxed">
                Full-stack production capabilities, combining live-action cinematography with advanced post-production rendering.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Live Action */}
            <div className="md:col-span-7 group bg-[#111111] border border-white/10 hover:border-botanical-green/40 shadow-sm transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden h-[450px]">
              <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-70 transition-opacity duration-700 mix-blend-luminosity" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=800')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-3xl text-white">videocam</span>
                </div>
                <div className="mt-auto">
                  <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">Commercial & Live Action</h3>
                  <p className="font-body text-base max-w-md leading-relaxed text-white/70">
                    High-end cinematography, on-location shoots, and studio productions directed for maximum narrative impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Animation & Motion */}
            <div className="md:col-span-5 group bg-[#111111] border border-white/10 hover:border-botanical-green/40 shadow-sm transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between bento-card relative overflow-hidden h-[450px]">
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-botanical-green/10 rounded-full blur-[80px] group-hover:bg-botanical-green/20 transition-colors duration-500"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <span className="material-symbols-outlined text-3xl text-white">animation</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white">Motion Graphics & 3D</h3>
                <p className="font-body text-base max-w-sm leading-relaxed text-white/70">
                  Complex data visualization, stylized 2D animations, and photorealistic 3D product rendering.
                </p>
                <div className="mt-auto flex gap-4 text-white/40">
                  <span className="text-[40px] material-symbols-outlined font-light">view_in_ar</span>
                  <span className="text-[40px] material-symbols-outlined font-light">360</span>
                </div>
              </div>
            </div>

            {/* Post Production & Editing */}
            <div className="md:col-span-12 group bg-[#111111] border border-white/10 hover:border-botanical-green/40 shadow-sm transition-all duration-500 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 bento-card relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(200,155,60,0.05),transparent_60%)]"></div>
              <div className="md:w-1/2 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shadow-sm backdrop-blur-md">
                    <span className="material-symbols-outlined text-2xl text-white">movie_edit</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-white/60 bg-white/5 px-3 py-1 rounded-full border border-white/10 tracking-widest">POST</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-white tracking-tight mb-4">Editing & Color Grading</h3>
                <p className="font-body text-base text-white/70 max-w-lg leading-relaxed mb-6">
                  The magic happens in the edit room. Precision cutting, professional DaVinci Resolve color grading, sound design, and VFX compositing.
                </p>
              </div>
              <div className="md:w-1/2 w-full flex flex-col gap-3 relative z-10">
                {/* Timeline mock */}
                <div className="w-full h-8 bg-white/5 rounded-md flex overflow-hidden border border-white/10">
                  <div className="w-1/4 h-full bg-botanical-green/40 border-r border-black/50"></div>
                  <div className="w-2/4 h-full bg-[#1A1A1A] border-r border-black/50 overflow-hidden relative">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:10px_100%]"></div>
                  </div>
                  <div className="w-1/4 h-full bg-botanical-green/20"></div>
                </div>
                <div className="w-full h-8 bg-white/5 rounded-md flex overflow-hidden border border-white/10">
                  <div className="w-1/3 h-full bg-[#2a2a2a] border-r border-black/50"></div>
                  <div className="w-1/3 h-full bg-botanical-green/30 border-r border-black/50"></div>
                  <div className="w-1/3 h-full bg-[#2a2a2a]"></div>
                </div>
              </div>
            </div>
            
            {/* Micro Services */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {[
                { title: "Social Shorts & Reels", desc: "High-retention vertical formats.", icon: "switch_video" },
                { title: "Corporate Interviews", desc: "Professional multi-cam setups.", icon: "mic" },
                { title: "Drone & Aerials", desc: "Licensed 4K drone videography.", icon: "flight" },
              ].map((service, idx) => (
                <div key={idx} className="group p-6 bg-[#111111] border border-white/10 rounded-2xl flex gap-5 items-start card-hover hover:border-botanical-green/30 transition-all duration-300">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-botanical-green/20 transition-colors">
                    <span className="material-symbols-outlined text-white text-[20px]">{service.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1.5 font-headline text-sm tracking-tight">{service.title}</h4>
                    <p className="text-xs text-white/50 font-body leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111111_0%,#000000_100%)] pointer-events-none"></div>
        <div className="max-w-container-max mx-auto px-mobile-margin text-center">
          
          <div className="relative z-10">
            <h2 className="font-headline text-3xl md:text-5xl mb-6 text-white font-extrabold tracking-tight">Ready to roll?</h2>
            <p className="font-body text-lg text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
              Contact us to discuss storyboards, budgets, and production timelines for your next video project.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => { window.location.href = "/contact"; }}
                className="bg-botanical-green text-white hover:bg-botanical-green-hover px-8 py-4 rounded-full font-bold text-sm hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg hover:shadow-xl"
              >
                Discuss Your Video Project →
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Video;
