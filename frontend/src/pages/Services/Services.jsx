import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import {
  Sparkles,
  ArrowRight,
  Code2,
  ShoppingBag,
  TrendingUp,
  Palette,
  Film,
  CheckCircle,
  Terminal,
  Cloud,
  Smartphone,
  Cpu,
  Store,
  BarChart3,
  Layers,
  PenTool,
  Video as VideoIcon,
  Play,
  Share2,
  Search,
  Check
} from "lucide-react";
import Input from "../../components/Input";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  {
    id: "technology",
    badge: "VERTICAL 01",
    title: "Technology & Software Development",
    icon: Code2,
    tagline: "Custom software, SaaS platforms, web apps, and AI/ML integrations.",
    description:
      "We design and develop scalable digital solutions that automate operations, improve customer experiences, and unlock new growth opportunities.",
    items: [
      {
        title: "Custom Software Development",
        desc: "Bespoke solutions engineered from the ground up to solve your unique business challenges. Robust, secure, and highly-leveraged enterprise tools.",
        icon: Terminal,
        tags: ["Enterprise Architecture", "Custom Engine"]
      },
      {
        title: "SaaS Product Development",
        desc: "Scalable multi-tenant cloud platforms built to expand customer value and support subscription infrastructure.",
        icon: Cloud,
        tags: ["Cloud Infrastructure", "Multi-Tenant"]
      },
      {
        title: "Web Design & Development",
        desc: "Cohesive, high-converting digital storefronts and marketing platforms built with Next.js, React, and modern web stacks.",
        icon: Code2,
        tags: ["React / Next.js", "High Conversion"]
      },
      {
        title: "Mobile App Development",
        desc: "Cross-platform iOS & Android mobile applications engineered for high performance and smooth user experience.",
        icon: Smartphone,
        tags: ["iOS & Android", "React Native"]
      },
      {
        title: "Artificial Intelligence & ML",
        desc: "Integrating machine learning algorithms, automated data pipelines, and AI assistants into existing business workflows.",
        icon: Cpu,
        tags: ["LLM Integration", "Automation"]
      }
    ]
  },
  {
    id: "ecommerce",
    badge: "VERTICAL 02",
    title: "E-Commerce Marketplace Management",
    icon: ShoppingBag,
    tagline: "Storefront setups, product catalog listings, PPC marketing, and inventory ops.",
    description:
      "Full end-to-end operational oversight for Amazon, Shopify, Walmart Marketplace, and multi-channel seller accounts to maximize revenue.",
    items: [
      {
        title: "Marketplace & Account Setup",
        desc: "Complete operational setup for Amazon Seller/Vendor Central, Walmart Marketplace, and premium retail channels.",
        icon: Store,
        tags: ["Amazon Central", "Walmart Seller"]
      },
      {
        title: "Seller Account & Store Mgmt",
        desc: "Day-to-day store administration, order management, account health monitoring, and dispute resolution.",
        icon: Layers,
        tags: ["Account Health", "Daily Ops"]
      },
      {
        title: "Amazon & Shopify Management",
        desc: "Custom headless Shopify storefronts, app integrations, speed audits, and Amazon catalog optimizations.",
        icon: ShoppingBag,
        tags: ["Shopify Plus", "Amazon FBA"]
      },
      {
        title: "Product Listing & Catalog",
        desc: "SEO-rich product descriptions, A+ content, bullet points optimization, and catalog structure cleanup.",
        icon: CheckCircle,
        tags: ["A+ Content", "SEO Listings"]
      },
      {
        title: "E-Commerce PPC & Sales Growth",
        desc: "Data-driven sponsored ads, search campaigns, and DSP targeting designed to lower ACOS and boost ROAS.",
        icon: BarChart3,
        tags: ["Sponsored Ads", "ROAS Tuning"]
      }
    ]
  },
  {
    id: "marketing",
    badge: "VERTICAL 03",
    title: "Digital Marketing & Growth",
    icon: TrendingUp,
    tagline: "Data-driven SEO optimization, performance marketing, and lead generation.",
    description:
      "We deploy conversion-optimized search campaigns, target social pipelines, and audit user landing journeys to drive maximum return on spend.",
    items: [
      {
        title: "Digital Marketing Strategy",
        desc: "Comprehensive growth roadmaps aligned with business objectives, target audience demographics, and market insights.",
        icon: TrendingUp,
        tags: ["Growth Roadmap", "Funnel Strategy"]
      },
      {
        title: "Search Engine Optimization (SEO)",
        desc: "Technical SEO audits, keyword research, on-page optimization, content strategies, and authority link building.",
        icon: Search,
        tags: ["On-Page & Off-Page", "Technical SEO"]
      },
      {
        title: "Performance Marketing",
        desc: "High-yield paid acquisition across Google Search, Shopping, Meta, and LinkedIn with continuous A/B testing.",
        icon: BarChart3,
        tags: ["Google Ads", "PPC Growth"]
      },
      {
        title: "Social Media Management",
        desc: "Full-spectrum organic social media curation, content calendars, community engagement, and brand voice scaling.",
        icon: Share2,
        tags: ["Instagram / Meta", "LinkedIn Ops"]
      },
      {
        title: "Paid Advertising & Campaigns",
        desc: "Targeted ad creative assets, lookalike audience building, retargeting pixels, and conversion rate optimization (CRO).",
        icon: Sparkles,
        tags: ["CRO Audits", "Retargeting"]
      }
    ]
  },
  {
    id: "creative",
    badge: "VERTICAL 04",
    title: "Graphic Design & Creative",
    icon: Palette,
    tagline: "Visual branding systems, UI/UX designs, and marketing creative assets.",
    description:
      "We deliver polished logos, structured brand books, custom illustration assets, and organic user experiences that resonate with target markets.",
    items: [
      {
        title: "Branding & Visual Identity",
        desc: "Bespoke logos, strict color guidelines, typography systems, brand statements, and complete vector asset packages.",
        icon: PenTool,
        tags: ["Brand Book", "Logo Systems"]
      },
      {
        title: "Graphic Design & Art",
        desc: "High-impact visual collaterals, digital banner packages, promotional flyers, and corporate brand presentations.",
        icon: Palette,
        tags: ["Digital Collateral", "Print & Web"]
      },
      {
        title: "Social Media Creatives",
        desc: "Custom templates, post graphics, carousel designs, and story assets built for social engagement.",
        icon: Share2,
        tags: ["Post Templates", "Carousels"]
      },
      {
        title: "Product Images & Infographics",
        desc: "High-converting product listing graphics, comparison charts, feature callout banners, and infographics.",
        icon: Layers,
        tags: ["Feature Infographics", "E-Com Assets"]
      },
      {
        title: "E-Commerce Storefront Design",
        desc: "Tailored UI/UX layouts for online stores, custom banner sets, hero visuals, and checkout interface design.",
        icon: Store,
        tags: ["Figma UI/UX", "Storefront Styling"]
      }
    ]
  },
  {
    id: "video",
    badge: "VERTICAL 05",
    title: "Video Editing & Production",
    icon: Film,
    tagline: "High-impact short-form reels, corporate explainers, and motion effects.",
    description:
      "We plan, produce, film, and edit premium short-form, corporate, and explainers with top-tier color grading and sound design.",
    items: [
      {
        title: "Professional Video Editing",
        desc: "Cinematic story cutting, multi-camera assembly, color grading, audio leveling, and high-resolution rendering.",
        icon: Film,
        tags: ["Color Grading", "Sound Design"]
      },
      {
        title: "Reels & Short-Form Content",
        desc: "Fast-paced vertical videos for Instagram Reels, YouTube Shorts, and TikTok designed for maximum retention.",
        icon: Play,
        tags: ["Vertical Reels", "TikTok & Shorts"]
      },
      {
        title: "Product & E-Commerce Videos",
        desc: "360-degree product showcases, feature highlight videos, and unboxing demonstrations for online stores.",
        icon: VideoIcon,
        tags: ["Product Demos", "Unboxing"]
      },
      {
        title: "Promotional Videos",
        desc: "High-conversion video ads, brand story teasers, event recaps, and launch promo materials.",
        icon: Sparkles,
        tags: ["Brand Teasers", "Launch Ads"]
      },
      {
        title: "Motion Graphics & Effects",
        desc: "Custom animated logos, lower thirds, title cards, dynamic transition packages, and 2D/3D visual effects.",
        icon: Layers,
        tags: ["Motion Logos", "2D/3D FX"]
      }
    ]
  }
];

const Services = () => {
  const containerRef = useRef(null);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("technology");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Technology & Software Development",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  // Handle hash scrolling on page load/hash change
  useLayoutEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
        setActiveTab(targetId);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-content > *",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", clearProps: "all" }
      );

      containerRef.current.querySelectorAll(".service-section").forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 85%",
              toggleActions: "play none none none",
              invalidateOnRefresh: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    setActiveTab(id);
    const elem = document.getElementById(id);
    if (elem) {
      const yOffset = -120;
      const y = elem.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      if (window.history.pushState) {
        window.history.pushState(null, "", `#${id}`);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem("nexivo_registrations") || "[]");
    const newRecord = {
      id: Date.now().toString(),
      fullName: formData.name,
      companyName: "N/A (Services Page Form)",
      email: formData.email,
      phone: "N/A",
      service: formData.service,
      budget: "Not Sure",
      description: formData.message || "No description provided",
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      }),
      timestamp: Date.now()
    };
    existing.push(newRecord);
    localStorage.setItem("nexivo_registrations", JSON.stringify(existing));

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        service: "Technology & Software Development",
        message: ""
      });
    }, 3000);
  };

  return (
    <div ref={containerRef} className="pt-20 bg-warm-bg min-h-screen text-left relative selection:bg-botanical-green/30">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-[100vh]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[600px] bg-botanical-green/5 blur-[120px] rounded-full pointer-events-none"></div>
      </div>

      {/* ── Hero Header ────────────────────────────────────────────── */}
      <header className="relative z-10 overflow-hidden border-b border-border-muted/50 pb-12 md:pb-16 pt-10 md:pt-14">
        <div className="max-w-container-max mx-auto px-mobile-margin text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-6 hero-content">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface border border-border-muted/60 rounded-full shadow-sm backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-botanical-green" />
              <span className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                Our Comprehensive Capabilities
              </span>
            </div>

            <h1
              className="font-headline font-extrabold text-ink-black leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.2rem)" }}
            >
              End-To-End Services Built For<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-botanical-green to-[#9a762b]">
                Digital Growth & Innovation
              </span>
            </h1>

            <p className="font-body text-body-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              Explore our full suite of professional services — from custom engineering and marketplace operations to performance marketing, brand design, and video production.
            </p>

            <div className="pt-2">
              <Link to="/contact">
                <button className="bg-ink-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-ink-black/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2">
                  Discuss Your Project <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Sticky Sub-Navigation Tabs ────────────────────────────── */}
      <nav className="sticky top-[64px] z-30 bg-white/90 backdrop-blur-md border-b border-border-muted/60 py-3 shadow-xs">
        <div className="max-w-container-max mx-auto px-mobile-margin overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-start md:justify-center gap-2 min-w-max">
            {servicesData.map((s) => {
              const IconComponent = s.icon;
              const isActive = activeTab === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-headline text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-botanical-green text-white border-botanical-green shadow-sm"
                      : "bg-surface text-secondary border-border-muted/50 hover:border-botanical-green/50 hover:text-ink-black"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{s.title.split("&")[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── All Service Verticals (Single Page Content) ────────────── */}
      <main className="relative z-10 max-w-container-max mx-auto px-mobile-margin py-12 md:py-20 space-y-20 md:space-y-28">
        {servicesData.map((vertical, index) => {
          const VerticalIcon = vertical.icon;
          return (
            <section
              key={vertical.id}
              id={vertical.id}
              className="service-section scroll-mt-28 bg-white border border-border-muted/50 rounded-3xl p-6 sm:p-10 md:p-14 shadow-sm relative overflow-hidden"
            >
              {/* Subtle background glow accent */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-botanical-green/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/3 translate-x-1/3"></div>

              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-border-muted/50 pb-8 mb-10 gap-6">
                <div className="space-y-3 max-w-3xl">
                  <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink-black tracking-tight flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-botanical-green/10 flex items-center justify-center text-botanical-green shrink-0">
                      <VerticalIcon className="w-5 h-5" />
                    </div>
                    {vertical.title}
                  </h2>
                  <p className="font-headline font-semibold text-body-md text-ink-black/80">
                    {vertical.tagline}
                  </p>
                  <p className="font-body text-secondary text-sm md:text-base leading-relaxed">
                    {vertical.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link to="/contact">
                    <button className="w-full sm:w-auto px-6 py-3 bg-surface hover:bg-botanical-green hover:text-white border border-border-muted text-ink-black rounded-xl font-headline font-bold text-xs transition-all duration-300 shadow-2xs flex items-center justify-center gap-2">
                      Get Quote For {vertical.title.split("&")[0]} →
                    </button>
                  </Link>
                </div>
              </div>

              {/* Grid of Service Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vertical.items.map((item, itemIdx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={itemIdx}
                      className="group bg-surface/50 border border-border-muted/40 hover:border-botanical-green/40 hover:bg-white hover:shadow-md transition-all duration-300 rounded-2xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-white border border-border-muted/50 flex items-center justify-center text-ink-black shadow-2xs mb-5 group-hover:bg-botanical-green group-hover:text-white transition-colors duration-300">
                          <ItemIcon className="w-5 h-5" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-ink-black mb-2 tracking-tight group-hover:text-botanical-green transition-colors">
                          {item.title}
                        </h3>
                        <p className="font-body text-xs text-secondary leading-relaxed mb-6">
                          {item.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 border-t border-border-muted/30 pt-4">
                        {item.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="font-headline text-[9px] font-bold text-secondary/70 bg-white border border-border-muted/40 px-2.5 py-1 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* ── Global Bottom Inquiry Form Section ────────────────────── */}
        <section className="bg-white border border-border-muted/60 rounded-3xl p-8 sm:p-12 md:p-16 shadow-lg relative overflow-hidden text-center">
          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-ink-black tracking-tight">
              Ready to Work Together?
            </h2>
            <p className="font-body text-secondary text-base leading-relaxed">
              Select the service area you need help with and send us a quick inquiry. Our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="max-w-xl mx-auto bg-surface p-6 sm:p-10 rounded-2xl border border-border-muted/60 text-left shadow-2xs">
            {submitted ? (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-14 h-14 bg-botanical-green/10 text-botanical-green rounded-full flex items-center justify-center mb-2">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="font-headline font-bold text-xl text-ink-black">Inquiry Sent Successfully!</h4>
                <p className="font-body text-sm text-secondary">
                  Thank you! We have received your message and will reach out to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-headline text-xs font-bold text-ink-black mb-1.5">
                    Your Name
                  </label>
                  <Input
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div>
                  <label className="block font-headline text-xs font-bold text-ink-black mb-1.5">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div>
                  <label className="block font-headline text-xs font-bold text-ink-black mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-white border border-border-muted text-ink-black py-3 px-4 font-body text-sm rounded-xl focus:outline-none focus:border-botanical-green"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-headline text-xs font-bold text-ink-black mb-1.5">
                    Message / Project Details (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly about your goals or requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-border-muted text-ink-black py-3 px-4 font-body text-sm rounded-xl focus:outline-none focus:border-botanical-green resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-botanical-green hover:opacity-90 text-white font-headline font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer mt-2"
                >
                  Submit Service Inquiry →
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Services;
