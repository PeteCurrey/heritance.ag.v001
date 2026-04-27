import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Card, CardContent } from "@/components/ui/Card";
import { Building2, HeartHandshake, ShieldCheck, PlayCircle, Users, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "For Care Homes & Hospices | Heritance",
  description: "Help residents share their life stories with the Heritance Legacy Vault programme for residential care facilities.",
};

export default function ForCareHomesPage() {
  return (
    <div className="flex flex-col w-full bg-warm-white font-lora min-h-screen pt-[72px]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-heritage text-warm-white py-20 lg:py-28">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('/images/pattern-parchment.png')] bg-repeat" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <SectionReveal>
              <span className="text-gold font-inter uppercase tracking-widest text-sm font-semibold mb-4 block">
                Enterprise Partnerships
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-6 tracking-tight leading-tight">
                Help Your Residents <br />
                <span className="italic text-sepia">Share Their Legacy</span>
              </h1>
              <p className="text-xl text-warm-white/80 mb-8 max-w-2xl font-lora leading-relaxed">
                The Heritance Legacy Vault programme provides care homes and hospices with a profound, therapeutic activity that honours residents and deeply connects with their families.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gold" size="lg">Request a Demo</Button>
                <Button variant="ghost" size="lg" className="bg-warm-white/10 text-warm-white hover:bg-warm-white/20 border border-warm-white/20">
                  Download Brochure
                </Button>
              </div>
            </SectionReveal>
          </div>
          <div className="flex-1 w-full max-w-md">
            <SectionReveal delay={200}>
              <div className="bg-parchment p-8 rounded-sm text-heritage relative shadow-2xl transform rotate-2">
                <div className="absolute -top-4 -left-4 bg-gold w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                  <PlayCircle className="text-warm-white w-6 h-6" />
                </div>
                <h3 className="font-playfair text-2xl font-bold mb-4">A Therapeutic Journey</h3>
                <p className="font-inter text-sm text-heritage/80 mb-6 italic">
                  "Introducing Heritance into our weekly activities has transformed the atmosphere. Residents who were previously withdrawn are now animated, sharing stories from their youth. It gives them profound purpose."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-mist rounded-full" />
                  <div>
                    <p className="font-bold text-sm">Margaret Barnes</p>
                    <p className="text-xs text-heritage/60">Activities Director, Sunrise Care</p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-mist/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">Why Partner with Heritance?</h2>
            <p className="text-lg text-heritage/70 max-w-2xl mx-auto">
              A fully managed solution designed specifically for the care sector.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SectionReveal delay={100}>
              <Card className="h-full bg-warm-white border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-8 text-center">
                  <HeartHandshake className="w-12 h-12 text-sepia mx-auto mb-6" />
                  <h3 className="font-playfair text-xl font-bold text-heritage mb-3">Meaningful Engagement</h3>
                  <p className="text-heritage/70 text-sm font-lora">
                    Reminiscence therapy has proven cognitive benefits. Our guided prompts help staff conduct meaningful interviews that stimulate memory and boost mood.
                  </p>
                </CardContent>
              </Card>
            </SectionReveal>

            <SectionReveal delay={200}>
              <Card className="h-full bg-warm-white border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-8 text-center">
                  <Users className="w-12 h-12 text-sepia mx-auto mb-6" />
                  <h3 className="font-playfair text-xl font-bold text-heritage mb-3">Family Connection</h3>
                  <p className="text-heritage/70 text-sm font-lora">
                    Families receive a secure link to view their loved one's stories, photos, and voice recordings, fostering deep gratitude towards your facility.
                  </p>
                </CardContent>
              </Card>
            </SectionReveal>

            <SectionReveal delay={300}>
              <Card className="h-full bg-warm-white border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-8 text-center">
                  <ShieldCheck className="w-12 h-12 text-sepia mx-auto mb-6" />
                  <h3 className="font-playfair text-xl font-bold text-heritage mb-3">Secure & Compliant</h3>
                  <p className="text-heritage/70 text-sm font-lora">
                    Built with enterprise-grade security and strict adherence to healthcare privacy regulations and GDPR. You control all access permissions.
                  </p>
                </CardContent>
              </Card>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Programme Features */}
      <section className="py-24 bg-parchment border-y border-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <SectionReveal>
                <h2 className="text-3xl md:text-4xl font-playfair font-bold text-heritage mb-6">The Facility Programme</h2>
                <p className="text-lg text-heritage/70 mb-8 font-lora">
                  We provide everything your staff needs to easily integrate legacy capturing into your care programme.
                </p>
                <ul className="space-y-4">
                  {[
                    "Dedicated facility portal to manage resident vaults",
                    "Tablet-optimized recording interface for easy bedside use",
                    "Automated AI transcription and narrative generation",
                    "Staff training and onboarding materials",
                    "Option to order wholesale printed Legacy Books",
                    "Co-branded family portals (Your Logo + Heritance)"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-6 h-6 text-sepia mr-3 shrink-0" />
                      <span className="text-heritage font-inter">{feature}</span>
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            </div>
            <div className="flex-1 w-full">
              <SectionReveal delay={200}>
                <div className="bg-warm-white p-8 rounded-sm shadow-xl border border-mist relative">
                  <div className="absolute top-0 right-0 bg-heritage text-warm-white px-4 py-1 text-xs font-inter font-bold tracking-wider rounded-bl-sm">
                    DASHBOARD PREVIEW
                  </div>
                  <div className="space-y-6 mt-4">
                    <div className="flex items-center justify-between border-b border-mist pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-mist rounded-full" />
                        <div>
                          <p className="font-bold text-heritage font-inter text-sm">Arthur Pendelton</p>
                          <p className="text-xs text-heritage/60 font-inter">Room 104 • 12 Recordings</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">View Vault</Button>
                    </div>
                    <div className="flex items-center justify-between border-b border-mist pb-4 opacity-70">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-mist rounded-full" />
                        <div>
                          <p className="font-bold text-heritage font-inter text-sm">Eleanor Smith</p>
                          <p className="text-xs text-heritage/60 font-inter">Room 212 • 5 Recordings</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">View Vault</Button>
                    </div>
                    <div className="flex items-center justify-between opacity-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-mist rounded-full" />
                        <div>
                          <p className="font-bold text-heritage font-inter text-sm">James Wilson</p>
                          <p className="text-xs text-heritage/60 font-inter">Room 118 • Ready to Start</p>
                        </div>
                      </div>
                      <Button variant="primary" size="sm" className="text-xs">Start Interview</Button>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <Building2 className="w-12 h-12 text-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-heritage mb-6">
              Bring Heritance to Your Facility
            </h2>
            <p className="text-lg text-heritage/70 mb-10 font-lora">
              Pricing is based on facility size and number of active resident vaults. Contact our enterprise team to design a programme that fits your needs.
            </p>
            <form className="bg-parchment p-8 rounded-sm shadow-sm border border-mist text-left max-w-lg mx-auto">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-inter text-heritage font-medium mb-1">Facility Name</label>
                  <input type="text" className="w-full h-10 px-3 bg-warm-white border border-mist rounded-sm focus:outline-none focus:border-sepia font-inter" />
                </div>
                <div>
                  <label className="block text-sm font-inter text-heritage font-medium mb-1">Your Email</label>
                  <input type="email" className="w-full h-10 px-3 bg-warm-white border border-mist rounded-sm focus:outline-none focus:border-sepia font-inter" />
                </div>
                <div className="pt-2">
                  <Button variant="primary" className="w-full">Request Information</Button>
                </div>
              </div>
            </form>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
