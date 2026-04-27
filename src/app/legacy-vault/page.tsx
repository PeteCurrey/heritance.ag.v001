import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Mic, Video, Type, PlayCircle, Settings, Share2, Download, Book, Lock, Clock } from "lucide-react";

export const metadata = {
  title: "Legacy Vault | Heritance",
  description: "Record and preserve your life story with guided prompts.",
};

export default function LegacyVaultPage() {
  return (
    <div className="flex flex-col w-full bg-heritage font-lora min-h-screen pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-warm-white">
        
        {/* Vault Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <SectionReveal>
            <div className="flex items-center gap-4 mb-2">
              <Lock className="w-5 h-5 text-gold" />
              <span className="text-gold font-inter uppercase tracking-widest text-sm font-semibold">
                Secure Vault Active
              </span>
            </div>
            <h1 className="text-4xl font-playfair font-bold">Thomas Reynolds' Legacy</h1>
            <p className="text-warm-white/70 mt-2 font-inter text-sm flex items-center">
              <Clock className="w-4 h-4 mr-2" /> Last updated: 2 days ago
            </p>
          </SectionReveal>
          
          <SectionReveal className="flex gap-3">
            <Button variant="ghost" className="bg-warm-white/10 text-warm-white hover:bg-warm-white/20 border border-warm-white/20">
              <Share2 className="w-4 h-4 mr-2" /> Share Access
            </Button>
            <Button variant="gold">
              <Book className="w-4 h-4 mr-2" /> View Chapters
            </Button>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Interview Area */}
          <div className="lg:col-span-2 space-y-8">
            <SectionReveal delay={100}>
              <div className="bg-warm-white text-heritage rounded-sm overflow-hidden shadow-xl">
                {/* Active Question */}
                <div className="p-8 border-b border-mist bg-parchment/30">
                  <span className="text-sepia font-inter text-xs font-bold uppercase tracking-wider mb-3 block">
                    Chapter 2: Early Years • Question 4 of 12
                  </span>
                  <h2 className="text-2xl font-playfair font-bold mb-4">
                    "What is your earliest childhood memory, and how old were you?"
                  </h2>
                  <p className="text-heritage/70 text-sm font-inter">
                    Tip: Try to describe the smells, sounds, or how you felt in that moment. Don't worry about getting dates exactly right.
                  </p>
                </div>

                {/* Recording Interface */}
                <div className="p-8 bg-black relative flex flex-col items-center justify-center min-h-[300px]">
                  {/* Mock Video Feed */}
                  <div className="absolute inset-0 opacity-40 mix-blend-screen">
                    <div className="w-full h-full bg-gradient-to-tr from-heritage to-black" />
                  </div>
                  
                  <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg cursor-pointer hover:bg-red-700 transition-colors animate-pulse">
                      <Video className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white font-inter font-medium mb-8">Click to start video recording</p>
                    
                    <div className="flex gap-4 justify-center">
                      <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-inter transition-colors backdrop-blur-sm">
                        <Mic className="w-4 h-4" /> Audio Only
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-inter transition-colors backdrop-blur-sm">
                        <Type className="w-4 h-4" /> Type Answer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Transcriptions / Past Answers */}
            <SectionReveal delay={200}>
              <h3 className="text-2xl font-playfair font-bold mb-4 flex items-center">
                Completed Responses <span className="ml-3 bg-warm-white/20 text-xs px-2 py-1 rounded-sm font-inter">3</span>
              </h3>
              <div className="space-y-4">
                <Card className="bg-warm-white/10 border-warm-white/20 text-warm-white">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-gold text-xs font-inter uppercase tracking-wider block mb-1">Q1: The Beginning</span>
                        <h4 className="font-playfair font-bold text-lg">"Where were you born, and what did your parents tell you about that day?"</h4>
                      </div>
                      <button className="p-2 bg-warm-white/10 rounded-full hover:bg-warm-white/20 transition-colors">
                        <PlayCircle className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-warm-white/70 text-sm font-lora italic border-l-2 border-gold pl-4 opacity-80 line-clamp-3">
                      "I was born in a small terrace house in Bristol. My mother always told me it was the coldest winter they'd had in a decade. The midwife couldn't get through the snow, so my father had to run down to the local pub to find someone who knew what they were doing..."
                    </p>
                    <div className="flex gap-4 mt-4 text-xs font-inter text-warm-white/50">
                      <span className="flex items-center"><Video className="w-3 h-3 mr-1" /> 04:12</span>
                      <span className="flex items-center">Transcribed by AI</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </SectionReveal>
          </div>

          {/* Sidebar / Progress */}
          <div className="space-y-6">
            <SectionReveal delay={300}>
              <div className="bg-warm-white text-heritage rounded-sm p-6 shadow-sm border border-mist">
                <h3 className="font-playfair font-bold text-xl mb-6">Interview Progress</h3>
                
                <div className="space-y-6">
                  {/* Chapter 1 */}
                  <div>
                    <div className="flex justify-between text-sm font-inter mb-2">
                      <span className="font-bold">1. The Beginning</span>
                      <span className="text-sepia">100%</span>
                    </div>
                    <div className="w-full bg-mist rounded-full h-2">
                      <div className="bg-sepia h-2 rounded-full w-full" />
                    </div>
                  </div>

                  {/* Chapter 2 */}
                  <div>
                    <div className="flex justify-between text-sm font-inter mb-2">
                      <span className="font-bold">2. Early Years</span>
                      <span className="text-sepia">25%</span>
                    </div>
                    <div className="w-full bg-mist rounded-full h-2">
                      <div className="bg-gold h-2 rounded-full w-1/4" />
                    </div>
                  </div>

                  {/* Chapter 3 */}
                  <div className="opacity-50">
                    <div className="flex justify-between text-sm font-inter mb-2">
                      <span className="font-medium">3. Love & Family</span>
                      <span>0%</span>
                    </div>
                    <div className="w-full bg-mist rounded-full h-2" />
                  </div>
                </div>

                <Button variant="secondary" className="w-full mt-8">View All Topics</Button>
              </div>
            </SectionReveal>

            <SectionReveal delay={400}>
              <div className="bg-parchment text-heritage rounded-sm p-6 shadow-sm border border-sepia/30">
                <h3 className="font-playfair font-bold text-lg mb-2 text-sepia">Need a Break?</h3>
                <p className="text-sm text-heritage/70 font-inter mb-4">
                  Legacy building takes time. Your progress is saved automatically. You can invite family members to ask questions too.
                </p>
                <Button variant="ghost" size="sm" className="w-full bg-white text-heritage text-xs font-semibold">
                  Save & Exit
                </Button>
              </div>
            </SectionReveal>
          </div>

        </div>
      </div>
    </div>
  );
}
