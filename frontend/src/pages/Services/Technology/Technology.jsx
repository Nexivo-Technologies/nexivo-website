import React, { useState, useLayoutEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Technology = () => {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Custom Software",
  });
  const [submitted, setSubmitted] = useState(false);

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

      // ── Core services cards — per element ────────────────────────────
      containerRef.current.querySelectorAll(".card-hover").forEach((card) => {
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

      // ── Booking/contact panel ────────────────────────────────────────
      const bookingPanel = containerRef.current.querySelector(".booking-panel");
      if (bookingPanel) {
        gsap.from(bookingPanel, {
          opacity: 0,
          y: 40,
          filter: "blur(4px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bookingPanel,
            start: "top 85%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", service: "Custom Software" });
    }, 2000);
  };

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
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Services / Technology</span>
            </div>

            {/* H1 */}
            <h1 className="font-headline font-extrabold text-ink-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Technology That<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">Moves Your Business</span><br />
              Forward.
            </h1>

            {/* Subtext */}
            <p className="font-body text-body-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              We design and develop scalable digital solutions that automate operations, improve customer experiences, and unlock new growth opportunities.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link to="/contact">
                <button className="bg-ink-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-ink-black/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Start Your Project →
                </button>
              </Link>
              <a href="#tech-services" className="px-8 py-4 rounded-full font-bold text-sm text-ink-black border border-border-muted/80 hover:bg-surface/50 hover:border-botanical-green/50 transition-all flex items-center gap-2 group backdrop-blur-sm">
                Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
          </div>
        </div>

        {/* Capability marquee strip */}
        <div className="mt-20 py-5 bg-surface/50 backdrop-blur-sm border-y border-border-muted/30 overflow-hidden hero-content">
          <div className="flex gap-12 items-center animate-marquee whitespace-nowrap w-max">
            {[
              "Custom Software", "SaaS Platforms", "Web Applications", "Mobile Apps",
              "Artificial Intelligence", "Cloud & DevOps", "API Integration", "UI/UX Design",
              "Shopify Development", "WordPress CMS", "24/7 Support", "Digital Transformation",
              "Custom Software", "SaaS Platforms", "Web Applications", "Mobile Apps",
              "Artificial Intelligence", "Cloud & DevOps", "API Integration", "UI/UX Design",
              "Shopify Development", "WordPress CMS", "24/7 Support", "Digital Transformation",
            ].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-headline text-[11px] font-bold text-secondary uppercase tracking-[0.15em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-botanical-green/60 inline-block shrink-0 shadow-[0_0_8px_rgba(200,155,60,0.5)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Core Services Grid */}
      <section id="tech-services" className="relative py-16 md:py-28 bg-surface-container-high text-left z-10">
        <div className="max-w-container-max mx-auto px-mobile-margin">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Specialized Engineering.</h2>
              <p className="text-secondary font-body text-lg leading-relaxed">
                Fourteen core disciplines designed to cover the entire software lifecycle, ensuring your product is performant, secure, and future-proof.
              </p>
            </div>
          </div>

          {/* SaaS-style Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* 1. Custom Software */}
            <div className="md:col-span-8 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-botanical-green/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="w-14 h-14 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-3xl text-ink-black">terminal</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">01</span>
                </div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold mb-4 text-ink-black tracking-tight">Custom Software Development</h3>
                <p className="text-secondary mb-8 max-w-lg font-body text-base leading-relaxed">
                  Bespoke solutions engineered from the ground up to solve your unique business challenges. We build robust, secure, and highly-leveraged enterprise tools.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 relative z-10">
                <span className="px-4 py-1.5 bg-surface border border-border-muted/50 rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-secondary/80">
                  ENTERPRISE ARCHITECTURE
                </span>
                <span className="px-4 py-1.5 bg-surface border border-border-muted/50 rounded-full font-headline text-[10px] font-bold uppercase tracking-widest text-secondary/80">
                  CUSTOM ENGINE
                </span>
              </div>
            </div>

            {/* 2. SaaS Platforms */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between card-hover relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-surface border border-border-muted/50 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-3xl text-ink-black">cloud_done</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">02</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-3 text-ink-black tracking-tight">SaaS Product Development</h3>
                <p className="text-secondary mb-8 font-body text-sm leading-relaxed">Scalable multi-tenant cloud platforms built to expand customer value.</p>
              </div>
              <div
                className="w-full h-40 rounded-2xl bg-surface-container-high bg-cover bg-center border border-border-muted/30 shadow-inner group-hover:scale-[1.02] transition-transform duration-700"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS07NfmWNE7QUNOZwGgLnuUP56QXyxIhXicFGaTZtByhTIKlO_WmmzjHkjJv2e3CaRvi7PSHt1XMMXdfsgMIxf-UtqliFBjb6uqC_f5JhjzjRwBjta5DYlAuT_d_4WD_8ZjL44_qVVTU6mQHCNIhgvQpIGkHWcDuhjAKmYSRXOzBdK8lqy-lRZDbqWQu_ImPLlEfmqeD6x4zhX16MXxd5FB1_rVMmqiW5m_zL3xuslcbUKNJP1E_c')",
                }}
              />
            </div>

            {/* 3. Web Design */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between card-hover relative overflow-hidden text-left">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-botanical-green/5 rounded-full blur-[40px] group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-2xl text-ink-black">web_asset</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">03</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Web Design &amp; Development</h3>
                <p className="text-secondary font-body text-sm leading-relaxed">Cohesive, high-converting digital storefronts and marketing assets.</p>
              </div>
            </div>

            {/* 4. Mobile Apps */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between card-hover relative overflow-hidden text-left">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-botanical-green/5 rounded-full blur-[40px] group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-2xl text-ink-black">smartphone</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">04</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Mobile App Development</h3>
                <p className="text-secondary font-body text-sm leading-relaxed">Cross-platform mobile apps targeting seamless iOS &amp; Android utility.</p>
              </div>
            </div>

            {/* 5. AI/ML Integration */}
            <div className="md:col-span-4 group bg-white border border-border-muted/40 hover:border-botanical-green/40 shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl p-10 flex flex-col justify-between card-hover relative overflow-hidden text-left">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-botanical-green/5 rounded-full blur-[40px] group-hover:bg-botanical-green/10 transition-colors duration-500"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 bg-surface border border-border-muted/50 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-2xl text-ink-black">psychology</span>
                  </div>
                  <span className="font-headline text-xs font-bold text-secondary bg-surface px-3 py-1 rounded-full border border-border-muted/30 tracking-widest">05</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-3 text-ink-black tracking-tight">Artificial Intelligence &amp; ML</h3>
                <p className="text-secondary font-body text-sm leading-relaxed">Integrating machine learning to automate complex data processing.</p>
              </div>
            </div>

            {/* Quick grid for 6-14 */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {[
                { title: "Cloud & DevOps Services", desc: "AWS & GCP cloud automation pipelines.", icon: "storage" },
                { title: "API & System Integration", desc: "Robust RESTful and GraphQL endpoints.", icon: "api" },
                { title: "UI/UX Design Services", desc: "Interface designs driven by user psychology.", icon: "palette" },
                { title: "CMS & E-Commerce", desc: "Custom setup of high-conversion frameworks.", icon: "shopping_cart" },
                { title: "Shopify Development", desc: "Tailored stores, logic flow, and checkout optimization.", icon: "storefront" },
                { title: "WordPress Development", desc: "Custom themes, plugins, and scalable setups.", icon: "language" },
                { title: "Digital Transformation", desc: "Modern technology audits and roadmap alignment.", icon: "question_answer" },
                { title: "Dedicated Dev Teams", desc: "On-demand technical experts to boost velocity.", icon: "groups" },
                { title: "24/7 Support", desc: "Ongoing maintenance and monitoring.", icon: "support_agent" },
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

      {/* Consultation Section (SaaS Modal Style) */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#F5F1EA_0%,#FFFFFF_100%)] pointer-events-none"></div>
        <div className="max-w-container-max mx-auto px-mobile-margin text-center relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl mb-6 text-ink-black font-extrabold tracking-tight">Ready to Build Something Amazing?</h2>
          <p className="text-secondary font-body text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
            From websites and branding to AI-powered solutions, contact us to start your next project.
          </p>
          
          <div className="max-w-[600px] mx-auto bg-surface/80 backdrop-blur-xl p-8 md:p-14 relative border border-border-muted/60 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] booking-panel text-left">
            
            <div className="absolute -top-12 right-10 w-24 h-24 bg-botanical-green/10 rounded-full blur-xl pointer-events-none"></div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-botanical-green/10 rounded-full flex items-center justify-center text-botanical-green mb-4">
                  <span className="material-symbols-outlined text-3xl">check</span>
                </div>
                <h4 className="text-2xl font-extrabold text-ink-black font-headline tracking-tight">Inquiry Submitted</h4>
                <p className="text-base text-secondary font-body">We will be in touch with you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <Input
                  placeholder="Full Name"
                  id="tech-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white/50 border-border-muted/50 focus:border-botanical-green/50 focus:bg-white rounded-xl py-4"
                />
                <Input
                  placeholder="Email Address"
                  id="tech-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white/50 border-border-muted/50 focus:border-botanical-green/50 focus:bg-white rounded-xl py-4"
                />
                <div className="relative">
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-white/50 border border-border-muted/50 text-ink-black py-4 px-4 font-body text-body-md rounded-xl focus:outline-none focus:border-botanical-green/50 focus:bg-white transition-all duration-300 appearance-none"
                  >
                    <option value="Custom Software">Custom Software</option>
                    <option value="AI/ML Integration">AI/ML Integration</option>
                    <option value="SaaS Platform">SaaS Platform</option>
                    <option value="Web Development">Web Development</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">expand_more</span>
                </div>
                <button type="submit" className="w-full bg-ink-black text-white py-4 rounded-xl font-bold hover:bg-ink-black/90 transition-all shadow-md hover:shadow-xl mt-4 text-base">
                  Discuss Your Technology Project →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;
