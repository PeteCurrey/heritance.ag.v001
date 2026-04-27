import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PhotoReveal } from "@/components/ui/PhotoReveal";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { AnimatedTree } from "@/components/homepage/AnimatedTree";
import { BookOpen, Camera, Heart, Quote, Star, Sparkles, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full font-lora">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-parchment">
        <AnimatedTree />
        
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_family.png"
            alt="Hands holding old family photographs"
            fill
            className="object-cover object-center opacity-40 mix-blend-multiply"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-parchment via-parchment/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="animate-page-reveal">
            <span className="text-sepia font-inter uppercase tracking-[0.2em] text-sm font-semibold mb-6 block">
              Heritance
            </span>
            <h1 className="text-5xl md:text-7xl font-playfair font-bold text-heritage mb-6 tracking-tight leading-tight">
              Your Family's Story <br className="hidden md:block" />
              <span className="italic text-sepia">Deserves to Be Told</span>
            </h1>
            <p className="text-xl md:text-2xl text-heritage/80 mb-10 max-w-2xl mx-auto font-lora leading-relaxed">
              The world's most beautiful platform for discovering your ancestry, capturing living memories, and creating an heirloom legacy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="primary" className="w-full sm:w-auto">
                Begin Your Journey
              </Button>
              <Button size="lg" variant="ghost" className="w-full sm:w-auto text-heritage bg-warm-white/50 backdrop-blur-sm border border-mist hover:bg-warm-white">
                Gift a Legacy Vault
              </Button>
            </div>
            <p className="mt-6 text-sm font-inter text-heritage/60">
              Trusted by over 50,000 families to preserve their stories.
            </p>
          </div>
        </div>
      </section>

      {/* Audience Paths Section */}
      <section className="py-24 bg-warm-white relative z-20 -mt-10 rounded-t-[3rem] shadow-xl border-t border-mist/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">Choose Your Path</h2>
            <p className="text-lg text-heritage/70 max-w-2xl mx-auto">
              Whether you are tracing your lineage or recording the wisdom of a grandparent, Heritance provides the tools to preserve what matters most.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Path 1 */}
            <SectionReveal delay={100}>
              <Link href="/research" className="group block h-full">
                <div className="bg-parchment rounded-sm overflow-hidden h-full border border-mist transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    <PhotoReveal
                      src="/images/path_research.png"
                      alt="Research family history"
                      fill
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-heritage/20 group-hover:bg-transparent transition-colors duration-300" />
                  </div>
                  <div className="p-8">
                    <BookOpen className="w-8 h-8 text-sepia mb-4" />
                    <h3 className="text-2xl font-playfair font-bold text-heritage mb-3">Research Your History</h3>
                    <p className="text-heritage/70 mb-6 line-clamp-3">
                      Build your family tree with our intuitive tools. Search billions of historical records and let our AI assistant guide your next discovery.
                    </p>
                    <span className="text-sepia font-inter font-medium flex items-center group-hover:text-gold transition-colors">
                      Start building <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </SectionReveal>

            {/* Path 2 */}
            <SectionReveal delay={200}>
              <Link href="/legacy-vault" className="group block h-full">
                <div className="bg-heritage rounded-sm overflow-hidden h-full border border-heritage transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    <PhotoReveal
                      src="/images/path_stories.png"
                      alt="Capture living stories"
                      fill
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  <div className="p-8">
                    <Camera className="w-8 h-8 text-gold mb-4" />
                    <h3 className="text-2xl font-playfair font-bold text-warm-white mb-3">Capture Living Stories</h3>
                    <p className="text-warm-white/70 mb-6 line-clamp-3">
                      Use our flagship Legacy Vault to interview elderly relatives. Guided prompts, video recording, and AI transcription preserve their exact words.
                    </p>
                    <span className="text-gold font-inter font-medium flex items-center group-hover:text-parchment transition-colors">
                      Open a vault <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </SectionReveal>

            {/* Path 3 */}
            <SectionReveal delay={300}>
              <Link href="/story-creator" className="group block h-full">
                <div className="bg-parchment rounded-sm overflow-hidden h-full border border-mist transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    <PhotoReveal
                      src="/images/path_legacy.png"
                      alt="Create your family legacy"
                      fill
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-heritage/20 group-hover:bg-transparent transition-colors duration-300" />
                  </div>
                  <div className="p-8">
                    <Sparkles className="w-8 h-8 text-sepia mb-4" />
                    <h3 className="text-2xl font-playfair font-bold text-heritage mb-3">Create Your Legacy</h3>
                    <p className="text-heritage/70 mb-6 line-clamp-3">
                      Transform facts into beautiful prose with our AI narrative generator. Print heirloom-quality books to pass down through generations.
                    </p>
                    <span className="text-sepia font-inter font-medium flex items-center group-hover:text-gold transition-colors">
                      Write your story <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-mist/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">How Heritance Works</h2>
            <p className="text-lg text-heritage/70 max-w-2xl mx-auto">
              A simple, guided process to ensure your family's memories are never lost to time.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-sepia/30 to-transparent" />
            
            <SectionReveal delay={100} className="relative z-10 text-center">
              <div className="w-24 h-24 mx-auto bg-parchment border-2 border-sepia rounded-full flex items-center justify-center mb-6 shadow-md">
                <span className="font-playfair text-3xl font-bold text-sepia">1</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold text-heritage mb-3">Discover</h3>
              <p className="text-heritage/70">
                Connect the dots of your past using our intuitive tree builder and billions of historical records.
              </p>
            </SectionReveal>

            <SectionReveal delay={200} className="relative z-10 text-center">
              <div className="w-24 h-24 mx-auto bg-parchment border-2 border-sepia rounded-full flex items-center justify-center mb-6 shadow-md">
                <span className="font-playfair text-3xl font-bold text-sepia">2</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold text-heritage mb-3">Capture</h3>
              <p className="text-heritage/70">
                Record the living history of your loved ones using our guided interview tools and AI transcriptions.
              </p>
            </SectionReveal>

            <SectionReveal delay={300} className="relative z-10 text-center">
              <div className="w-24 h-24 mx-auto bg-parchment border-2 border-sepia rounded-full flex items-center justify-center mb-6 shadow-md">
                <span className="font-playfair text-3xl font-bold text-sepia">3</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold text-heritage mb-3">Preserve</h3>
              <p className="text-heritage/70">
                Generate beautiful narrative chapters and print heirloom-quality books to share with future generations.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Gift a Legacy CTA */}
      <section className="py-24 bg-heritage text-warm-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gift_legacy.png"
            alt="Grandparent and grandchild"
            fill
            className="object-cover object-center opacity-20 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <Heart className="w-12 h-12 text-gold mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Give the Gift of Their Story, <br />
              <span className="italic text-gold">Before It's Too Late</span>
            </h2>
            <p className="text-xl text-warm-white/80 mb-10 font-lora">
              The most meaningful gift you can give is the opportunity for someone to tell their life story. Gift a Legacy Vault today.
            </p>
            <Button variant="gold" size="lg">
              Explore Gift Packages
            </Button>
          </SectionReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-4">Voices of Heritance</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SectionReveal delay={100}>
              <div className="bg-warm-white p-8 rounded-sm shadow-sm border border-mist relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-sepia/20" />
                <div className="flex text-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-heritage/80 italic mb-6">
                  "Listening to my father recount his childhood in the Legacy Vault... it's a treasure I'll cherish forever. Heritance made it so easy for him to open up."
                </p>
                <div className="font-inter">
                  <p className="font-bold text-heritage">Sarah Jenkins</p>
                  <p className="text-sm text-heritage/60">London, UK</p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={200}>
              <div className="bg-warm-white p-8 rounded-sm shadow-sm border border-mist relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-sepia/20" />
                <div className="flex text-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-heritage/80 italic mb-6">
                  "The AI narrative generator took the dry facts I found and turned them into a captivating story about my great-grandfather's voyage. Simply magic."
                </p>
                <div className="font-inter">
                  <p className="font-bold text-heritage">David Miller</p>
                  <p className="text-sm text-heritage/60">Edinburgh, Scotland</p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={300}>
              <div className="bg-warm-white p-8 rounded-sm shadow-sm border border-mist relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-sepia/20" />
                <div className="flex text-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-heritage/80 italic mb-6">
                  "When the printed Legacy Book arrived, my mother wept. Seeing her family's history treated with such reverence and beauty was profoundly moving."
                </p>
                <div className="font-inter">
                  <p className="font-bold text-heritage">Emma Thompson</p>
                  <p className="text-sm text-heritage/60">Bath, UK</p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-24 bg-warm-white border-t border-mist/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="text-4xl font-playfair font-bold text-heritage mb-6">Ready to preserve your legacy?</h2>
            <p className="text-lg text-heritage/70 mb-10 max-w-2xl mx-auto">
              Join thousands of families who trust Heritance to secure their memories, trace their roots, and tell their unique stories.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg">Start Your Free Trial</Button>
              <Button variant="secondary" size="lg">View Pricing</Button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
