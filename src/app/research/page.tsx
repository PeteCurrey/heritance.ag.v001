import React from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Search, MapPin, Users, History, FileText, ChevronRight, PlusCircle, Sparkles } from "lucide-react";

export const metadata = {
  title: "Research Hub | Heritance",
  description: "Discover your ancestry and build your family tree.",
};

export default function ResearchHubPage() {
  return (
    <div className="flex flex-col w-full bg-mist/10 font-lora min-h-screen pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0 space-y-6">
            <div className="bg-warm-white border border-mist p-4 rounded-sm shadow-sm">
              <div className="flex items-center gap-3 border-b border-mist pb-4 mb-4">
                <div className="w-12 h-12 bg-heritage rounded-sm flex items-center justify-center text-warm-white font-playfair font-bold text-xl">
                  R
                </div>
                <div>
                  <h3 className="font-bold text-heritage font-inter text-sm">Reynolds Family</h3>
                  <p className="text-xs text-heritage/60 font-inter">42 People • 3 Generations</p>
                </div>
              </div>
              
              <nav className="space-y-1 font-inter text-sm">
                <a href="#" className="flex items-center gap-3 px-3 py-2 bg-mist/30 text-heritage rounded-sm font-medium">
                  <Users className="w-4 h-4 text-sepia" /> Family Tree
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors">
                  <Search className="w-4 h-4" /> Search Records
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors">
                  <History className="w-4 h-4" /> AI Discoveries <span className="bg-sepia text-warm-white text-[10px] px-2 py-0.5 rounded-full ml-auto">3 New</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors">
                  <MapPin className="w-4 h-4" /> Places
                </a>
              </nav>
            </div>

            <Card className="bg-parchment border-sepia/30">
              <CardContent className="p-4 pt-4">
                <h4 className="font-playfair font-bold text-heritage mb-2">Need Help?</h4>
                <p className="text-xs text-heritage/70 mb-4 font-inter">
                  Our AI genealogist can suggest where to look next based on gaps in your tree.
                </p>
                <Button variant="ghost" size="sm" className="w-full text-xs border border-sepia text-sepia hover:bg-sepia hover:text-warm-white">
                  Ask AI Genealogist
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            <SectionReveal>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-playfair font-bold text-heritage">Family Tree</h1>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    <PlusCircle className="w-4 h-4 mr-2" /> Add Person
                  </Button>
                  <Button variant="primary" size="sm">
                    View Options
                  </Button>
                </div>
              </div>

              {/* Tree Visualizer Mockup */}
              <div className="bg-warm-white border border-mist rounded-sm p-8 shadow-sm h-[600px] relative overflow-hidden flex items-center justify-center">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5 bg-[url('/images/pattern-parchment.png')] bg-repeat pointer-events-none" />
                
                <div className="relative w-full max-w-4xl h-full flex flex-col items-center">
                  
                  {/* Grandparents Level */}
                  <div className="flex justify-center gap-16 mb-16 relative">
                    {/* Node */}
                    <div className="bg-white border-2 border-heritage rounded-sm p-3 w-48 text-center shadow-md relative z-10">
                      <p className="font-bold font-inter text-sm text-heritage">William Reynolds</p>
                      <p className="text-xs text-heritage/60 font-inter">1892 - 1974</p>
                      <p className="text-xs text-sepia font-inter mt-1 flex items-center justify-center"><MapPin className="w-3 h-3 mr-1" /> London, UK</p>
                    </div>

                    <div className="bg-white border-2 border-mist rounded-sm p-3 w-48 text-center shadow-sm relative z-10 opacity-70">
                      <p className="font-bold font-inter text-sm text-heritage">Martha Davies</p>
                      <p className="text-xs text-heritage/60 font-inter">1895 - 1980</p>
                      <Button variant="ghost" size="sm" className="h-6 mt-2 text-xs text-sepia hover:bg-mist p-0 w-full">
                        <Search className="w-3 h-3 mr-1" /> Find Records
                      </Button>
                    </div>

                    {/* Connecting lines */}
                    <div className="absolute top-1/2 left-24 right-24 h-0.5 bg-heritage/30 -z-0" />
                    <div className="absolute top-1/2 left-1/2 w-0.5 h-16 bg-heritage/30 -z-0" />
                  </div>

                  {/* Parents Level */}
                  <div className="flex justify-center gap-16 mb-16 relative">
                    <div className="bg-white border-2 border-heritage rounded-sm p-3 w-48 text-center shadow-md relative z-10 ring-2 ring-gold ring-offset-2">
                      <div className="absolute -top-3 -right-3 bg-sepia text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-md">
                        <FileText className="w-3 h-3" />
                      </div>
                      <p className="font-bold font-inter text-sm text-heritage">Thomas Reynolds</p>
                      <p className="text-xs text-heritage/60 font-inter">1928 - 2012</p>
                      <p className="text-xs text-sepia font-inter mt-1 flex items-center justify-center"><MapPin className="w-3 h-3 mr-1" /> Bristol, UK</p>
                    </div>

                    {/* Connecting lines */}
                    <div className="absolute -top-16 left-1/2 w-0.5 h-16 bg-heritage/30 -z-0" />
                  </div>

                  {/* Tools Overlay */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-mist rounded-sm p-2 flex gap-2 shadow-sm">
                    <button className="w-8 h-8 flex items-center justify-center text-heritage/70 hover:bg-mist hover:text-heritage rounded-sm transition-colors">+</button>
                    <button className="w-8 h-8 flex items-center justify-center text-heritage/70 hover:bg-mist hover:text-heritage rounded-sm transition-colors">-</button>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* AI Discoveries Section */}
            <SectionReveal delay={200}>
              <h2 className="text-2xl font-playfair font-bold text-heritage mb-4 mt-12 flex items-center">
                <Sparkles className="w-5 h-5 text-sepia mr-2" /> AI Discoveries
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 flex gap-4">
                    <div className="w-12 h-12 bg-parchment rounded-sm flex items-center justify-center shrink-0 border border-mist">
                      <FileText className="w-6 h-6 text-sepia" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm font-inter text-heritage">1911 Census Record Found</h4>
                      <p className="text-xs text-heritage/70 mt-1 line-clamp-2 font-inter">
                        We found a possible match for "William Reynolds" living in Southwark, London in 1911.
                      </p>
                      <span className="text-xs text-sepia font-inter font-medium mt-2 block flex items-center">Review Match <ChevronRight className="w-3 h-3 ml-1" /></span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 flex gap-4">
                    <div className="w-12 h-12 bg-parchment rounded-sm flex items-center justify-center shrink-0 border border-mist">
                      <Users className="w-6 h-6 text-sepia" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm font-inter text-heritage">Potential Parents Identified</h4>
                      <p className="text-xs text-heritage/70 mt-1 line-clamp-2 font-inter">
                        Based on birth records in Bristol, we suggest reviewing these candidates for Martha Davies' parents.
                      </p>
                      <span className="text-xs text-sepia font-inter font-medium mt-2 block flex items-center">View Suggestions <ChevronRight className="w-3 h-3 ml-1" /></span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
