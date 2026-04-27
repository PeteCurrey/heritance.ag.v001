import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Check, Gift, Heart, Sparkles, BookOpen, Shield } from "lucide-react";

export const metadata = {
  title: "Pricing | Heritance",
  description: "Choose the perfect plan to preserve your family's legacy. Heritance offers flexible pricing for research, storytelling, and archiving.",
};

export default function PricingPage() {
  return (
    <div className="flex flex-col w-full bg-warm-white font-lora min-h-screen pt-12">
      {/* Header */}
      <section className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionReveal>
          <span className="text-sepia font-inter uppercase tracking-widest text-sm font-semibold mb-4 block">
            Membership
          </span>
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-heritage mb-6 tracking-tight">
            Invest in Your Family's <span className="italic text-sepia">Legacy</span>
          </h1>
          <p className="text-xl text-heritage/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you're just starting your research or ready to capture a lifetime of memories, we have a plan for you.
          </p>
          
          <div className="inline-flex items-center justify-center p-1 bg-parchment border border-mist rounded-sm mb-16">
            <button className="px-6 py-2 rounded-sm font-inter text-sm font-semibold text-heritage bg-warm-white shadow-sm transition-all">
              Monthly
            </button>
            <button className="px-6 py-2 rounded-sm font-inter text-sm font-medium text-heritage/60 hover:text-heritage transition-all">
              Annually <span className="text-sepia ml-1">(Save 20%)</span>
            </button>
          </div>
        </SectionReveal>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Discoverer */}
          <SectionReveal delay={100}>
            <Card className="h-full flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="text-center pt-10 pb-6 border-b border-mist/50 bg-parchment/30">
                <BookOpen className="w-8 h-8 text-sepia mx-auto mb-4" />
                <CardTitle className="text-2xl mb-2">Discoverer</CardTitle>
                <CardDescription className="text-base h-10">For those beginning their family history journey.</CardDescription>
                <div className="mt-6 mb-2">
                  <span className="text-4xl font-playfair font-bold text-heritage">£14</span>
                  <span className="text-heritage/60 font-inter text-sm">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow pt-8 px-8">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">Build unlimited family trees</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">Access to UK historical records</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">Basic AI research assistant</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">5GB Family Archive storage</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0 mt-auto">
                <Button className="w-full" variant="ghost" size="lg">Start Free Trial</Button>
              </CardFooter>
            </Card>
          </SectionReveal>

          {/* Storyteller */}
          <SectionReveal delay={200}>
            <Card className="h-full flex flex-col relative overflow-hidden border-sepia/50 shadow-md transform md:-translate-y-4">
              <div className="absolute top-0 inset-x-0 h-1 bg-gold" />
              <div className="absolute top-4 right-4 bg-gold text-warm-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm font-inter">
                Most Popular
              </div>
              <CardHeader className="text-center pt-10 pb-6 border-b border-mist/50 bg-parchment/60">
                <Sparkles className="w-8 h-8 text-gold mx-auto mb-4" />
                <CardTitle className="text-2xl mb-2">Storyteller</CardTitle>
                <CardDescription className="text-base h-10">Capture living stories and create beautiful narratives.</CardDescription>
                <div className="mt-6 mb-2">
                  <span className="text-4xl font-playfair font-bold text-heritage">£39</span>
                  <span className="text-heritage/60 font-inter text-sm">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow pt-8 px-8">
                <ul className="space-y-4">
                  <li className="flex items-start font-medium">
                    <Check className="w-5 h-5 text-gold mr-3 shrink-0" />
                    <span className="text-heritage text-sm">Everything in Discoverer, plus:</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-gold mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">Full Legacy Vault access (Video/Audio)</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-gold mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">AI Story Creator (unlimited chapters)</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-gold mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">DNA result interpretation tools</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-gold mr-3 shrink-0" />
                    <span className="text-heritage/80 text-sm">50GB Family Archive storage</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0 mt-auto">
                <Button className="w-full" variant="gold" size="lg">Start Free Trial</Button>
              </CardFooter>
            </Card>
          </SectionReveal>

          {/* Legacy Keeper */}
          <SectionReveal delay={300}>
            <Card className="h-full flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-heritage text-warm-white">
              <CardHeader className="text-center pt-10 pb-6 border-b border-warm-white/10 bg-heritage">
                <Shield className="w-8 h-8 text-sepia mx-auto mb-4" />
                <CardTitle className="text-2xl mb-2 text-warm-white">Legacy Keeper</CardTitle>
                <CardDescription className="text-base h-10 text-warm-white/70">The ultimate family history preservation experience.</CardDescription>
                <div className="mt-6 mb-2">
                  <span className="text-4xl font-playfair font-bold text-warm-white">£99</span>
                  <span className="text-warm-white/60 font-inter text-sm">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow pt-8 px-8">
                <ul className="space-y-4">
                  <li className="flex items-start font-medium">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-warm-white text-sm">Everything in Storyteller, plus:</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-warm-white/80 text-sm">1 Free Printed Legacy Book annually</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-warm-white/80 text-sm">Global historical records access</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-warm-white/80 text-sm">AI Photo enhancement & restoration</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-sepia mr-3 shrink-0" />
                    <span className="text-warm-white/80 text-sm">Unlimited Family Archive storage</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="p-8 pt-0 mt-auto">
                <Button className="w-full bg-warm-white text-heritage hover:bg-parchment" size="lg">Start Free Trial</Button>
              </CardFooter>
            </Card>
          </SectionReveal>
        </div>
      </section>

      {/* Gift Section */}
      <section className="py-24 bg-parchment border-t border-b border-mist/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="bg-warm-white rounded-sm shadow-sm border border-mist p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <Gift className="w-12 h-12 text-gold mb-6 mx-auto md:mx-0" />
                <h2 className="text-3xl font-playfair font-bold text-heritage mb-4">Gift a Legacy Vault</h2>
                <p className="text-heritage/70 mb-6 leading-relaxed font-lora">
                  Give a loved one the opportunity to record their life story. A guided, emotional experience that results in a beautiful digital and physical legacy.
                </p>
                <Link href="/gift-a-legacy-vault">
                  <Button variant="secondary" size="lg">Explore Gift Packages</Button>
                </Link>
              </div>
              <div className="flex-1 w-full bg-mist/20 rounded-sm p-6 border border-mist/50 relative overflow-hidden">
                <Heart className="absolute -bottom-4 -right-4 w-32 h-32 text-sepia/5" />
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-center p-4 bg-warm-white rounded-sm shadow-sm">
                    <span className="font-playfair font-semibold text-heritage">Starter Gift</span>
                    <span className="font-inter font-bold text-sepia">£49</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-warm-white rounded-sm shadow-sm border border-gold/30">
                    <span className="font-playfair font-semibold text-heritage">Storyteller Gift <span className="text-xs text-gold ml-2 uppercase font-inter tracking-wider">Popular</span></span>
                    <span className="font-inter font-bold text-sepia">£99</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-warm-white rounded-sm shadow-sm">
                    <span className="font-playfair font-semibold text-heritage">Full Legacy Gift</span>
                    <span className="font-inter font-bold text-sepia">£199</span>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-warm-white max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl font-playfair font-bold text-heritage mb-4">Frequently Asked Questions</h2>
        </SectionReveal>
        <div className="space-y-8">
          {[
            {
              q: "Can I cancel my subscription at any time?",
              a: "Yes, you can cancel your monthly subscription at any time. If you cancel, you will still have access to your account until the end of your billing cycle. Your data will be safely stored even if you pause."
            },
            {
              q: "What happens to my family tree if I stop paying?",
              a: "Your family tree remains yours. If you downgrade to a free account, you can still view your tree, but you will lose access to premium records, the AI assistant, and the Legacy Vault features."
            },
            {
              q: "Are my family records and stories secure?",
              a: "Absolutely. We use bank-level encryption and are strictly GDPR compliant. Your family's data, photos, and recordings are never sold or shared with third parties without your explicit consent."
            }
          ].map((faq, i) => (
            <SectionReveal key={i} delay={i * 100}>
              <div className="border-b border-mist pb-6">
                <h3 className="font-playfair text-xl font-bold text-heritage mb-3">{faq.q}</h3>
                <p className="text-heritage/70 font-lora">{faq.a}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
