import React, { useState } from "react";
import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Instagram, Send } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="w-full py-16 md:py-24 bg-surface text-ink-black border-t border-border-muted text-left">
      <div className="max-w-container-max mx-auto px-6 md:px-10">
        
        {/* Main layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-border-muted">
          
          {/* Brand Info & Socials */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="/nexigo-logo.png" 
                alt="Nexivo Solutions Logo" 
                className="w-10 h-10 rounded-lg object-cover bg-white border border-border-muted" 
              />
              <div>
                <span className="font-headline text-lg md:text-xl font-bold uppercase tracking-widest text-ink-black block leading-tight">
                  NEXIVO SOLUTIONS
                </span>
                <span className="font-headline text-[10px] font-bold text-secondary uppercase tracking-widest block mt-0.5">
                  From Ideas to Impact
                </span>
              </div>
            </div>
            <p className="font-body text-xs md:text-sm text-secondary max-w-sm leading-relaxed">
              We help businesses build, grow, and scale through technology, e-commerce, digital marketing, and creative solutions.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://www.linkedin.com/in/nexivo-solutions-a445a7422?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-border-muted flex items-center justify-center text-secondary hover:text-botanical-green hover:border-botanical-green transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/nexivosolutions?igsh=NzMyejd1MzFkYnRq"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-border-muted flex items-center justify-center text-secondary hover:text-botanical-green hover:border-botanical-green transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links columns wrapper (8-col) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-headline text-[11px] font-bold text-botanical-green uppercase tracking-widest">
                Quick Links
              </h4>
              <ul className="space-y-2.5 font-body text-xs md:text-sm text-secondary">
                <li><Link to="/" className="hover:text-botanical-green transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-botanical-green transition-colors">About Us</Link></li>
                <li><Link to="/blogs" className="hover:text-botanical-green transition-colors">Blogs</Link></li>
                <li><a href="/#industries" className="hover:text-botanical-green transition-colors">Industries</a></li>
                <li><Link to="/contact" className="hover:text-botanical-green transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4 md:col-span-2">
              <h4 className="font-headline text-[11px] font-bold text-botanical-green uppercase tracking-widest">
                Services
              </h4>
              <ul className="space-y-2.5 font-body text-xs md:text-sm text-secondary">
                <li><Link to="/services#technology" className="hover:text-botanical-green transition-colors">Technology &amp; Software Dev</Link></li>
                <li><Link to="/services#ecommerce" className="hover:text-botanical-green transition-colors">E-Commerce Management</Link></li>
                <li><Link to="/services#marketing" className="hover:text-botanical-green transition-colors">Digital Marketing &amp; Growth</Link></li>
                <li><Link to="/services#creative" className="hover:text-botanical-green transition-colors">Graphic Design &amp; Creative</Link></li>
                <li><Link to="/services#video" className="hover:text-botanical-green transition-colors">Video Editing &amp; Production</Link></li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="space-y-4">
              <h4 className="font-headline text-[11px] font-bold text-botanical-green uppercase tracking-widest">
                Newsletter
              </h4>
              <p className="font-body text-xs text-secondary leading-relaxed">
                Stay updated with our latest digital strategies and software tools.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-border-muted rounded-lg py-2.5 pl-3 pr-10 font-body text-xs focus:outline-none focus:border-botanical-green transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-2.5 bg-botanical-green hover:bg-botanical-green-hover text-white rounded-md flex items-center justify-center transition-colors cursor-pointer border-none"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </div>
                {subscribed && (
                  <p className="text-[10px] text-botanical-green font-semibold animate-fade-in">
                    Thank you for subscribing!
                  </p>
                )}
              </form>
            </div>
            
          </div>

        </div>

        {/* Contact direct indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-border-muted text-xs text-secondary">
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-lg border border-border-muted flex items-center justify-center text-botanical-green">
              <Mail className="w-4 h-4" />
            </div>
            <a href="mailto:solutionsnexivo@gmail.com" className="hover:text-botanical-green transition-colors">
              solutionsnexivo@gmail.com
            </a>
          </div>
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-lg border border-border-muted flex items-center justify-center text-botanical-green">
              <Phone className="w-4 h-4" />
            </div>
            <span>+91 6265-249072</span>
          </div>
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-lg border border-border-muted flex items-center justify-center text-botanical-green">
              <MapPin className="w-4 h-4" />
            </div>
            <span>Indore, Madhya Pradesh, India</span>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] font-body text-secondary/60 gap-4">
          <span>© 2026 Nexivo Solutions. All Rights Reserved.</span>
          <span className="font-headline uppercase tracking-widest text-[9px] text-secondary/40">
            NEXIVO SOLUTIONS • FROM IDEAS TO IMPACT
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
