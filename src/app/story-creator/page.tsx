import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Sparkles, Edit3, BookOpen, Download, Settings, RefreshCcw, Save, LayoutTemplate } from "lucide-react";

export const metadata = {
  title: "Story Creator | Heritance",
  description: "Transform facts into beautiful prose with our AI narrative generator.",
};

export default function StoryCreatorPage() {
  return (
    <div className="flex flex-col w-full bg-mist/10 font-lora min-h-screen pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-sepia" />
              <span className="text-sepia font-inter uppercase tracking-widest text-sm font-semibold">
                AI Narrative Generator
              </span>
            </div>
            <h1 className="text-4xl font-playfair font-bold text-heritage">Story Creator</h1>
          </SectionReveal>
          
          <SectionReveal className="flex gap-3">
            <Button variant="ghost" className="border border-mist bg-warm-white">
              <Save className="w-4 h-4 mr-2" /> Save Draft
            </Button>
            <Button variant="primary">
              <BookOpen className="w-4 h-4 mr-2" /> Preview Book
            </Button>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)] min-h-[600px]">
          
          {/* Left Panel: Inputs & Chapters */}
          <SectionReveal className="lg:col-span-4 flex flex-col gap-6 h-full">
            <Card className="flex-1 overflow-y-auto flex flex-col">
              <div className="p-4 border-b border-mist bg-parchment/30 sticky top-0 z-10 flex justify-between items-center">
                <h3 className="font-playfair font-bold text-lg text-heritage">Source Material</h3>
                <Button variant="ghost" size="sm" className="h-8 text-xs px-2">
                  <LayoutTemplate className="w-3 h-3 mr-1" /> Change Subject
                </Button>
              </div>
              <CardContent className="p-4 space-y-6 flex-1">
                
                {/* Selected Subject */}
                <div>
                  <p className="text-xs font-inter uppercase tracking-wider text-heritage/50 mb-2">Subject</p>
                  <div className="flex items-center gap-3 bg-mist/20 p-3 rounded-sm border border-mist">
                    <div className="w-10 h-10 bg-heritage text-warm-white rounded-full flex items-center justify-center font-playfair font-bold">WR</div>
                    <div>
                      <p className="font-bold text-sm font-inter text-heritage">William Reynolds</p>
                      <p className="text-xs text-heritage/60 font-inter">1892 - 1974</p>
                    </div>
                  </div>
                </div>

                {/* Sources Included */}
                <div>
                  <p className="text-xs font-inter uppercase tracking-wider text-heritage/50 mb-2">Included Sources</p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-2 hover:bg-mist/20 rounded-sm cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-sepia" />
                      <span className="text-sm font-inter text-heritage">Family Tree Data (Birth, Marriage, Death)</span>
                    </label>
                    <label className="flex items-center gap-3 p-2 hover:bg-mist/20 rounded-sm cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-sepia" />
                      <span className="text-sm font-inter text-heritage">1911 & 1921 Census Records</span>
                    </label>
                    <label className="flex items-center gap-3 p-2 hover:bg-mist/20 rounded-sm cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-sepia" />
                      <span className="text-sm font-inter text-heritage">Military Service Records (WWI)</span>
                    </label>
                    <label className="flex items-center gap-3 p-2 hover:bg-mist/20 rounded-sm cursor-pointer">
                      <input type="checkbox" defaultChecked className="accent-sepia" />
                      <span className="text-sm font-inter text-heritage">3 Voice Recordings (Thomas Reynolds Vault)</span>
                    </label>
                  </div>
                </div>

                {/* Narrative Style */}
                <div>
                  <p className="text-xs font-inter uppercase tracking-wider text-heritage/50 mb-2">Narrative Style</p>
                  <select className="w-full p-2 border border-mist rounded-sm bg-warm-white text-sm font-inter text-heritage focus:outline-none focus:border-sepia">
                    <option>Biographical & Historical (Standard)</option>
                    <option>Emotional & Reflective</option>
                    <option>Journalistic / Documentary</option>
                    <option>First-Person Perspective</option>
                  </select>
                </div>

              </CardContent>
              <div className="p-4 border-t border-mist bg-warm-white sticky bottom-0">
                <Button className="w-full bg-gold text-warm-white hover:bg-gold/90">
                  <Sparkles className="w-4 h-4 mr-2" /> Generate Chapter
                </Button>
              </div>
            </Card>
          </SectionReveal>

          {/* Right Panel: Editor */}
          <SectionReveal className="lg:col-span-8 flex flex-col h-full" delay={100}>
            <div className="bg-warm-white border border-mist rounded-sm shadow-sm flex flex-col flex-1 overflow-hidden">
              
              {/* Editor Toolbar */}
              <div className="flex items-center justify-between p-3 border-b border-mist bg-mist/10">
                <div className="flex gap-1">
                  <select className="p-1 border-transparent bg-transparent text-sm font-inter text-heritage focus:ring-0">
                    <option>Chapter 3: The Great War</option>
                    <option>Chapter 1: Early Life</option>
                    <option>Chapter 2: Coming of Age</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage/60 hover:text-heritage">
                    <RefreshCcw className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage/60 hover:text-heritage">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage/60 hover:text-heritage">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Document Area */}
              <div className="flex-1 overflow-y-auto p-12 bg-[#faf9f5]">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl font-playfair font-bold text-heritage mb-8 text-center">
                    Chapter 3: The Great War
                  </h2>
                  
                  <div className="prose prose-stone prose-lg font-lora text-heritage/90 focus:outline-none" contentEditable suppressContentEditableWarning={true}>
                    <p className="first-letter:text-5xl first-letter:font-playfair first-letter:font-bold first-letter:text-sepia first-letter:mr-1 first-letter:float-left">
                      When war broke out in the summer of 1914, William was a young man of twenty-two, working as a clerk in the bustling port of Bristol. The census records of 1911 show him living at 42 Clifton Street with his parents, a quiet life that was about to be irreversibly changed.
                    </p>
                    <p>
                      According to his military service records, William enlisted in the Gloucestershire Regiment on September 4th, 1914, swept up in the patriotic fervor that gripped the nation. His physical examination noted he was five feet eight inches tall, with blue eyes and dark hair—a detail that brings a sudden flash of color to the sepia-toned documents of the era.
                    </p>
                    <p className="px-6 py-4 border-l-2 border-gold bg-gold/5 italic text-heritage/80 my-6">
                      "I remember my father telling me about the day Granddad William left for France," his son Thomas recalled in a 2021 interview. "He said the whole street came out to wave him off. He was wearing his uniform, looking incredibly smart, but he told my dad later that he was absolutely terrified."
                    </p>
                    <p>
                      He was assigned to the 1st Battalion and saw action at the Battle of the Somme in 1916. The stark, bureaucratic entries in his service file—"Wounded in Action, 14 July 1916"—mask the unimaginable reality of those days. He had sustained shrapnel wounds to his left leg, an injury that would grant him a permanent limp, a physical reminder of the cost of duty.
                    </p>
                    <p>
                      Discharged in 1917, William returned to a changed Bristol, and a changed world. The man who came back was quieter, older than his years, but as Thomas remembered, "He never lost his kindness. The war took his mobility, but it never took his heart."
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </SectionReveal>

        </div>
      </div>
    </div>
  );
}
