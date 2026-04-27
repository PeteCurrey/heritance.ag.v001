import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { PhotoReveal } from "@/components/ui/PhotoReveal";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Heart, Gift, Camera, Mail, Calendar, Sparkles } from "lucide-react";

export const metadata = {
  title: "Gift a Legacy Vault | Heritance",
  description: "Give the gift of a lifetime. A Legacy Vault helps an elderly loved one record their life story and memories.",
};

export default function GiftLegacyVaultPage() {
  return (
    <div className="flex flex-col w-full bg-warm-white font-lora min-h-screen pt-[72px]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-heritage text-warm-white py-24 lg:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gift_legacy.png"
            alt="Emotional moment between grandparent and grandchild"
            fill
            className="object-cover object-center opacity-30 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-heritage via-heritage/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <Heart className="w-12 h-12 text-gold mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6 tracking-tight">
              Before Their Stories <br className="hidden md:block" />
              <span className="italic text-gold">Are Gone</span>
            </h1>
            <p className="text-xl md:text-2xl text-warm-white/80 max-w-2xl mx-auto mb-10 font-lora leading-relaxed">
              Give an elderly parent or grandparent the most meaningful gift: the platform, guidance, and opportunity to record their life story.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" className="w-full sm:w-auto">
                Choose a Gift Package
              </Button>
            </div>
            <p className="mt-8 text-sm font-inter text-warm-white/60 tracking-widest uppercase">
              Perfect for Christmas, Mother's Day, or Father's Day
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* How the Gift Works */}
      <section className="py-24 bg-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">How It Works</h2>
            <p className="text-lg text-heritage/70 max-w-2xl mx-auto">
              A seamless, emotional gifting experience that respects their pace and comfort.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-mist -translate-y-1/2 z-0" />
            
            {[
              {
                icon: <Gift className="w-8 h-8 text-sepia" />,
                title: "1. You Purchase",
                desc: "Select a package and write a personal message. Choose whether to send it immediately or schedule for a special date."
              },
              {
                icon: <Mail className="w-8 h-8 text-sepia" />,
                title: "2. They Receive",
                desc: "They receive a beautiful digital (or physical) welcome package with your message and a simple access code."
              },
              {
                icon: <Camera className="w-8 h-8 text-sepia" />,
                title: "3. They Record",
                desc: "Using the Legacy Vault, they answer guided prompts via video, audio, or text at their own pace."
              },
              {
                icon: <Sparkles className="w-8 h-8 text-sepia" />,
                title: "4. You Share",
                desc: "Their memories are securely saved, transcribed, and organised into chapters for the whole family to cherish."
              }
            ].map((step, i) => (
              <SectionReveal key={i} delay={i * 100} className="relative z-10">
                <div className="bg-warm-white border border-mist p-8 rounded-sm shadow-sm h-full text-center">
                  <div className="bg-parchment w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-sepia/30">
                    {step.icon}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-heritage mb-3">{step.title}</h3>
                  <p className="text-heritage/70 text-sm">{step.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing/Packages */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">Choose Your Gift Package</h2>
            <p className="text-lg text-heritage/70 max-w-2xl mx-auto">
              All packages include a personalised digital gift card and beautifully designed welcome instructions.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SectionReveal delay={100}>
              <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center pt-8 pb-6 bg-parchment/30">
                  <CardTitle className="text-2xl mb-2">Starter</CardTitle>
                  <CardDescription>A gentle introduction to legacy preservation.</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-playfair font-bold text-heritage">£49</span>
                    <span className="text-heritage/60 font-inter text-sm"> / one-time</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow pt-8">
                  <ul className="space-y-4 font-inter text-sm text-heritage/80">
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> 3 Months Storyteller Access</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> 50 Guided Interview Prompts</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> Digital Gift Delivery</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> Basic Audio Transcription</li>
                  </ul>
                </CardContent>
                <CardFooter className="pb-8">
                  <Button variant="secondary" className="w-full">Gift Starter</Button>
                </CardFooter>
              </Card>
            </SectionReveal>

            <SectionReveal delay={200}>
              <Card className="h-full flex flex-col border-gold shadow-md relative transform md:-translate-y-4">
                <div className="absolute top-0 inset-x-0 h-1 bg-gold" />
                <div className="absolute top-4 right-4 bg-gold text-warm-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm font-inter">
                  Most Popular
                </div>
                <CardHeader className="text-center pt-8 pb-6 bg-parchment/60">
                  <CardTitle className="text-2xl mb-2">Storyteller</CardTitle>
                  <CardDescription>The complete digital legacy experience.</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-playfair font-bold text-heritage">£99</span>
                    <span className="text-heritage/60 font-inter text-sm"> / one-time</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow pt-8">
                  <ul className="space-y-4 font-inter text-sm text-heritage/80">
                    <li className="flex items-start"><span className="text-gold mr-2">✓</span> 12 Months Storyteller Access</li>
                    <li className="flex items-start"><span className="text-gold mr-2">✓</span> Full Library of Interview Prompts</li>
                    <li className="flex items-start"><span className="text-gold mr-2">✓</span> AI Story Generator (10 Chapters)</li>
                    <li className="flex items-start"><span className="text-gold mr-2">✓</span> Scheduled Email Delivery</li>
                  </ul>
                </CardContent>
                <CardFooter className="pb-8">
                  <Button variant="gold" className="w-full">Gift Storyteller</Button>
                </CardFooter>
              </Card>
            </SectionReveal>

            <SectionReveal delay={300}>
              <Card className="h-full flex flex-col bg-heritage text-warm-white">
                <CardHeader className="text-center pt-8 pb-6 border-b border-warm-white/10">
                  <CardTitle className="text-2xl mb-2 text-warm-white">Full Legacy</CardTitle>
                  <CardDescription className="text-warm-white/70">The ultimate heirloom package.</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-playfair font-bold text-warm-white">£199</span>
                    <span className="text-warm-white/60 font-inter text-sm"> / one-time</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow pt-8">
                  <ul className="space-y-4 font-inter text-sm text-warm-white/80">
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> Lifetime Legacy Keeper Access</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> Physical Welcome Box via Post</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> 1 Printed Hardcover Legacy Book</li>
                    <li className="flex items-start"><span className="text-sepia mr-2">✓</span> Premium AI Photo Restoration</li>
                  </ul>
                </CardContent>
                <CardFooter className="pb-8">
                  <Button className="w-full bg-warm-white text-heritage hover:bg-parchment">Gift Full Legacy</Button>
                </CardFooter>
              </Card>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
