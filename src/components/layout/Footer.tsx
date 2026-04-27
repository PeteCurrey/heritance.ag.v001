import React from "react";
import Link from "next/link";
import { Mail, ShieldCheck, Award, Globe, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const footerLinks = {
  product: [
    { name: "Research Hub", href: "/research" },
    { name: "Legacy Vault", href: "/legacy-vault" },
    { name: "Story Creator", href: "/story-creator" },
    { name: "Archive", href: "/archive" },
    { name: "Book Shop", href: "/book-shop" },
  ],
  resources: [
    { name: "Research Guides", href: "/guides" },
    { name: "Surnames", href: "/surnames" },
    { name: "Genealogy Glossary", href: "/glossary" },
    { name: "DNA Discovery", href: "/dna" },
    { name: "Heritance Answers", href: "/answers" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Care Homes & Hospices", href: "/for-care-homes" },
    { name: "Pricing", href: "/pricing" },
    { name: "Gift a Vault", href: "/gift-a-legacy-vault" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "GDPR Compliance", href: "/gdpr" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-heritage text-warm-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-warm-white/10">
          {/* Brand and Newsletter */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-warm-white flex items-center justify-center rounded-sm">
                <span className="text-heritage font-playfair text-xl font-bold">H</span>
              </div>
              <span className="text-warm-white font-playfair text-2xl font-bold tracking-tight">
                Heritance
              </span>
            </Link>
            <p className="text-warm-white/70 font-lora max-w-sm">
              The world's most beautifully designed platform for capturing, preserving, and sharing your family's precious legacy.
            </p>
            <div className="space-y-4">
              <h4 className="font-playfair text-lg font-semibold">Join the Heritance Journal</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-warm-white/5 border border-warm-white/20 rounded-sm px-4 py-2 flex-grow font-inter text-sm focus:outline-none focus:border-gold transition-colors"
                />
                <Button variant="gold" size="sm">Subscribe</Button>
              </div>
            </div>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-gold transition-colors"><Globe size={20} /></Link>
              <Link href="#" className="hover:text-gold transition-colors"><MessageCircle size={20} /></Link>
              <Link href="#" className="hover:text-gold transition-colors"><Share2 size={20} /></Link>
              <Link href="#" className="hover:text-gold transition-colors"><Mail size={20} /></Link>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h4 className="font-playfair text-lg font-semibold">Platform</h4>
            <ul className="space-y-4">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-warm-white/70 hover:text-gold transition-colors text-sm font-inter">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-playfair text-lg font-semibold">Discovery</h4>
            <ul className="space-y-4">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-warm-white/70 hover:text-gold transition-colors text-sm font-inter">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-playfair text-lg font-semibold">Our Mission</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-warm-white/70 hover:text-gold transition-colors text-sm font-inter">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2 text-warm-white/40 grayscale hover:grayscale-0 transition-all opacity-50">
              <ShieldCheck size={18} />
              <span className="text-xs uppercase tracking-widest font-inter">GDPR Compliant</span>
            </div>
            <div className="flex items-center space-x-2 text-warm-white/40 grayscale hover:grayscale-0 transition-all opacity-50">
              <Award size={18} />
              <span className="text-xs uppercase tracking-widest font-inter">AGRA Member</span>
            </div>
            <div className="flex items-center space-x-2 text-warm-white/40 grayscale hover:grayscale-0 transition-all opacity-50">
              <Globe size={18} />
              <span className="text-xs uppercase tracking-widest font-inter">Global Records</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.name} href={link.href} className="text-xs text-warm-white/40 hover:text-gold transition-colors uppercase tracking-widest font-inter">
                {link.name}
              </Link>
            ))}
          </div>

          <p className="text-xs text-warm-white/30 font-inter">
            © {new Date().getFullYear()} Heritance Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
