import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ShoppingBag, Star, ArrowRight, ShieldCheck, Truck } from "lucide-react";

export const metadata = {
  title: "Legacy Book Shop | Heritance",
  description: "Print beautiful heirloom-quality books of your family history.",
};

export default function BookShopPage() {
  return (
    <div className="flex flex-col w-full bg-warm-white font-lora min-h-screen pt-[72px]">
      
      {/* Hero */}
      <section className="bg-heritage text-warm-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">The Legacy Book Shop</h1>
            <p className="text-lg text-warm-white/70 max-w-2xl mx-auto font-lora">
              Transform your digital stories and research into physical heirlooms designed to last for generations.
            </p>
          </SectionReveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <SectionReveal>
            <div className="relative aspect-[4/3] bg-mist/20 rounded-sm overflow-hidden flex items-center justify-center p-8 border border-mist shadow-inner">
              <div className="w-[60%] h-full bg-[#3D2C23] shadow-2xl relative rotate-[-2deg] transform transition-transform hover:rotate-0 rounded-sm border-l border-[#5C4535]">
                {/* Mock Book Cover */}
                <div className="absolute inset-y-0 left-4 right-8 border-2 border-[#5C4535]/30 p-4 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border border-gold/50 rounded-full flex items-center justify-center mb-6">
                    <span className="font-playfair text-gold text-xl">R</span>
                  </div>
                  <h2 className="font-playfair text-2xl font-bold text-gold tracking-widest uppercase">The Reynolds</h2>
                  <h3 className="font-lora italic text-gold/70 mt-2 text-sm">Family History</h3>
                  <div className="mt-8 w-8 h-px bg-gold/50" />
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={100}>
            <span className="text-sepia font-inter uppercase tracking-widest text-xs font-bold mb-2 block">Flagship Product</span>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-heritage mb-6">Premium Hardcover Edition</h2>
            <p className="text-heritage/70 mb-6 leading-relaxed">
              Our most popular format. Printed on heavy, archival-quality 148gsm Mohawk Superfine paper with a beautiful linen-wrapped hardcover and gold foil stamping. Lay-flat binding ensures your photographs span beautifully across pages.
            </p>
            <ul className="space-y-3 mb-8 font-inter text-sm text-heritage/80">
              <li className="flex items-center"><Star className="w-4 h-4 text-gold mr-3" /> Archival-quality paper (lasts 200+ years)</li>
              <li className="flex items-center"><Star className="w-4 h-4 text-gold mr-3" /> Custom foil stamping on cover and spine</li>
              <li className="flex items-center"><Star className="w-4 h-4 text-gold mr-3" /> Lay-flat binding for panoramic photos</li>
              <li className="flex items-center"><Star className="w-4 h-4 text-gold mr-3" /> Up to 200 pages included</li>
            </ul>
            <div className="flex items-center gap-6 mb-8">
              <div className="text-3xl font-playfair font-bold text-heritage">From £89</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="flex-1">
                <ShoppingBag className="w-5 h-5 mr-2" /> Start Designing
              </Button>
            </div>
          </SectionReveal>
        </div>

        {/* Other Options */}
        <SectionReveal className="mb-12 text-center">
          <h2 className="text-3xl font-playfair font-bold text-heritage mb-4">More Ways to Print</h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <SectionReveal delay={100}>
            <div className="border border-mist rounded-sm p-6 text-center hover:shadow-md transition-shadow bg-white">
              <div className="h-48 bg-mist/20 mb-6 flex items-center justify-center rounded-sm">
                <div className="w-24 h-32 bg-sepia shadow-md rounded-sm border-l-2 border-white/20" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-heritage mb-2">Softcover Edition</h3>
              <p className="text-sm text-heritage/60 font-inter mb-4 h-10">Perfect for printing multiple copies to share with extended family.</p>
              <div className="font-playfair font-bold text-lg text-heritage mb-4">From £39</div>
              <Button variant="ghost" className="w-full border border-mist">Select</Button>
            </div>
          </SectionReveal>

          <SectionReveal delay={200}>
            <div className="border border-mist rounded-sm p-6 text-center hover:shadow-md transition-shadow bg-white relative">
              <div className="absolute top-4 right-4 bg-gold text-white text-xs font-inter font-bold px-2 py-1 rounded-sm">NEW</div>
              <div className="h-48 bg-mist/20 mb-6 flex items-center justify-center rounded-sm">
                <div className="w-32 h-24 bg-[#1C1C1C] shadow-lg rounded-sm border-l-4 border-heritage" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-heritage mb-2">Leather Heirloom</h3>
              <p className="text-sm text-heritage/60 font-inter mb-4 h-10">Hand-bound in premium Italian leather with raised spine bands.</p>
              <div className="font-playfair font-bold text-lg text-heritage mb-4">From £199</div>
              <Button variant="ghost" className="w-full border border-mist">Select</Button>
            </div>
          </SectionReveal>

          <SectionReveal delay={300}>
            <div className="border border-mist rounded-sm p-6 text-center hover:shadow-md transition-shadow bg-white">
              <div className="h-48 bg-mist/20 mb-6 flex items-center justify-center rounded-sm gap-2">
                <div className="w-16 h-24 bg-[#F5EDD3] shadow-md border border-mist rotate-[-5deg]" />
                <div className="w-16 h-24 bg-[#F5EDD3] shadow-md border border-mist rotate-[5deg]" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-heritage mb-2">Archive Prints</h3>
              <p className="text-sm text-heritage/60 font-inter mb-4 h-10">High-quality loose prints of your restored photos and documents.</p>
              <div className="font-playfair font-bold text-lg text-heritage mb-4">From £15</div>
              <Button variant="ghost" className="w-full border border-mist">Select</Button>
            </div>
          </SectionReveal>
        </div>

        {/* Quality Guarantee */}
        <div className="bg-parchment border border-sepia/20 rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 flex items-start gap-4">
            <ShieldCheck className="w-10 h-10 text-sepia shrink-0" />
            <div>
              <h4 className="font-playfair font-bold text-lg text-heritage mb-1">Our Heirloom Guarantee</h4>
              <p className="text-sm text-heritage/70 font-inter">We partner with the world's best bookbinders. If your book arrives with any defects in printing or binding, we will replace it free of charge.</p>
            </div>
          </div>
          <div className="flex-1 flex items-start gap-4">
            <Truck className="w-10 h-10 text-sepia shrink-0" />
            <div>
              <h4 className="font-playfair font-bold text-lg text-heritage mb-1">Global Shipping</h4>
              <p className="text-sm text-heritage/70 font-inter">Books are printed on demand at facilities near you to ensure fast, secure delivery anywhere in the world within 10-14 days.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
