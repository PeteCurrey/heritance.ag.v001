import React from "react";
import { Metadata } from "next";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { History, MapPin, Users, BookOpen, Search, ArrowRight } from "lucide-react";

type Props = {
  params: { surname: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const surname = params.surname.charAt(0).toUpperCase() + params.surname.slice(1);
  return {
    title: `${surname} Surname History & Genealogy | Heritance`,
    description: `Discover the origins, meaning, and historical records of the ${surname} family name. Explore your heritage with Heritance.`,
  };
}

export default function SurnamePage({ params }: Props) {
  const surname = params.surname.charAt(0).toUpperCase() + params.surname.slice(1);

  return (
    <div className="flex flex-col w-full bg-mist/10 font-lora min-h-screen pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Hero Section */}
        <SectionReveal className="mb-12">
          <div className="bg-heritage text-warm-white p-12 rounded-sm shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern-parchment.png')] bg-repeat" />
            <div className="relative z-10 text-center">
              <span className="text-gold font-inter uppercase tracking-widest text-xs font-bold mb-4 block">Surname Research Hub</span>
              <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">The {surname} Family</h1>
              <p className="text-xl text-warm-white/80 max-w-2xl mx-auto font-lora italic">
                "A name that echoes through history, carrying the stories of generations."
              </p>
            </div>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Origin & Meaning */}
            <SectionReveal delay={100}>
              <h2 className="text-3xl font-playfair font-bold text-heritage mb-6 border-b border-mist pb-2">Origin & Meaning</h2>
              <div className="prose prose-stone prose-lg font-lora text-heritage/80">
                <p>
                  The surname <strong>{surname}</strong> is a name of ancient lineage, with roots that reach deep into the historical tapestry of its region. Preliminary research suggests it may have originated as a topographic name for someone who lived near a specific geographical feature, or perhaps as an occupational name reflecting the trade of an ancestor.
                </p>
                <p>
                  In the centuries since its first recorded appearance, the {surname} family has spread across the globe, each branch adding its own unique chapter to the collective family history.
                </p>
              </div>
            </SectionReveal>

            {/* Historical Records */}
            <SectionReveal delay={200}>
              <h2 className="text-3xl font-playfair font-bold text-heritage mb-6 border-b border-mist pb-2">Available Records</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="bg-warm-white border-mist">
                  <CardContent className="p-6 flex items-start gap-4">
                    <History className="w-8 h-8 text-sepia shrink-0" />
                    <div>
                      <h3 className="font-bold font-playfair text-lg text-heritage">Census Returns</h3>
                      <p className="text-sm text-heritage/60 font-inter mt-1">12,450+ records across UK & US census from 1841-1921.</p>
                      <Button variant="ghost" size="sm" className="mt-4 p-0 text-sepia hover:bg-transparent flex items-center">
                        Explore Records <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-warm-white border-mist">
                  <CardContent className="p-6 flex items-start gap-4">
                    <BookOpen className="w-8 h-8 text-sepia shrink-0" />
                    <div>
                      <h3 className="font-bold font-playfair text-lg text-heritage">Parish Records</h3>
                      <p className="text-sm text-heritage/60 font-inter mt-1">Baptisms, marriages, and burials dating back to the 16th century.</p>
                      <Button variant="ghost" size="sm" className="mt-4 p-0 text-sepia hover:bg-transparent flex items-center">
                        Explore Records <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </SectionReveal>

            {/* AI Generation Hook */}
            <SectionReveal delay={300}>
              <div className="bg-parchment border border-sepia/30 p-8 rounded-sm text-center">
                <h3 className="font-playfair font-bold text-2xl text-heritage mb-4">Are you a {surname}?</h3>
                <p className="text-heritage/70 font-lora mb-6 max-w-xl mx-auto">
                  Our AI can scan millions of records to find your specific branch of the {surname} tree and help you write your own family story.
                </p>
                <Button variant="primary" size="lg">Start Your {surname} Research</Button>
              </div>
            </SectionReveal>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <SectionReveal delay={400}>
              <div className="bg-warm-white border border-mist p-6 rounded-sm shadow-sm">
                <h3 className="font-playfair font-bold text-xl text-heritage mb-4">Related Surnames</h3>
                <ul className="space-y-3 font-inter text-sm text-heritage/70">
                  <li className="hover:text-sepia cursor-pointer flex items-center"><Search className="w-4 h-4 mr-2" /> {surname}son</li>
                  <li className="hover:text-sepia cursor-pointer flex items-center"><Search className="w-4 h-4 mr-2" /> De {surname}</li>
                  <li className="hover:text-sepia cursor-pointer flex items-center"><Search className="w-4 h-4 mr-2" /> {surname}wood</li>
                </ul>
              </div>
            </SectionReveal>

            <SectionReveal delay={500}>
              <div className="bg-heritage text-warm-white p-6 rounded-sm shadow-sm">
                <h3 className="font-playfair font-bold text-xl mb-4">Distribution Map</h3>
                <div className="aspect-square bg-warm-white/10 rounded-sm flex items-center justify-center border border-warm-white/20 italic text-sm text-warm-white/50">
                  Interactive Map Coming Soon
                </div>
                <p className="text-xs text-warm-white/60 mt-4 font-inter">
                  See where the {surname} family name is most prevalent across the globe.
                </p>
              </div>
            </SectionReveal>
          </div>

        </div>
      </div>
    </div>
  );
}
