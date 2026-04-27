import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Folder, Image as ImageIcon, FileText, Music, UploadCloud, Search, Filter, MoreVertical, Sparkles } from "lucide-react";

export const metadata = {
  title: "Family Archive | Heritance",
  description: "Securely store, organize, and enhance your family's precious memories.",
};

export default function ArchivePage() {
  return (
    <div className="flex flex-col w-full bg-warm-white font-lora min-h-screen pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <SectionReveal>
            <h1 className="text-3xl font-playfair font-bold text-heritage">Family Archive</h1>
            <p className="text-heritage/60 font-inter text-sm mt-1">1.2 GB of 50 GB used • 342 Items</p>
          </SectionReveal>
          
          <SectionReveal className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-heritage/40" />
              <input 
                type="text" 
                placeholder="Search by name, year, or place..." 
                className="w-full pl-9 pr-4 py-2 bg-mist/20 border border-mist rounded-sm text-sm font-inter focus:outline-none focus:border-sepia"
              />
            </div>
            <Button variant="primary">
              <UploadCloud className="w-4 h-4 mr-2" /> Upload
            </Button>
          </SectionReveal>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <SectionReveal>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-inter uppercase tracking-wider text-heritage/50 mb-3 font-semibold">Collections</h3>
                  <ul className="space-y-1 font-inter text-sm">
                    <li><a href="#" className="flex items-center justify-between p-2 bg-mist/30 text-heritage rounded-sm font-medium"><span className="flex items-center"><Folder className="w-4 h-4 mr-2 text-sepia" /> All Files</span> <span>342</span></a></li>
                    <li><a href="#" className="flex items-center justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span className="flex items-center"><ImageIcon className="w-4 h-4 mr-2" /> Photos</span> <span>215</span></a></li>
                    <li><a href="#" className="flex items-center justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span className="flex items-center"><FileText className="w-4 h-4 mr-2" /> Documents</span> <span>84</span></a></li>
                    <li><a href="#" className="flex items-center justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span className="flex items-center"><Music className="w-4 h-4 mr-2" /> Audio/Video</span> <span>43</span></a></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-inter uppercase tracking-wider text-heritage/50 mb-3 font-semibold">Decades</h3>
                  <ul className="space-y-1 font-inter text-sm">
                    <li><a href="#" className="flex justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span>1960s</span> <span>45</span></a></li>
                    <li><a href="#" className="flex justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span>1950s</span> <span>62</span></a></li>
                    <li><a href="#" className="flex justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span>1940s</span> <span>28</span></a></li>
                    <li><a href="#" className="flex justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span>1930s</span> <span>15</span></a></li>
                    <li><a href="#" className="flex justify-between p-2 text-heritage/70 hover:bg-mist/30 hover:text-heritage rounded-sm transition-colors"><span>Pre-1930</span> <span>34</span></a></li>
                  </ul>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            
            {/* AI Enhancement Banner */}
            <SectionReveal delay={100} className="mb-8">
              <div className="bg-gradient-to-r from-heritage to-[#3A5C3A] rounded-sm p-6 text-warm-white flex flex-col md:flex-row items-center justify-between shadow-md relative overflow-hidden">
                <div className="absolute -right-10 -top-10 opacity-10">
                  <Sparkles className="w-40 h-40" />
                </div>
                <div className="relative z-10 mb-4 md:mb-0">
                  <h3 className="font-playfair font-bold text-xl mb-1 flex items-center">
                    <Sparkles className="w-5 h-5 text-gold mr-2" /> Try AI Photo Restoration
                  </h3>
                  <p className="text-warm-white/80 font-inter text-sm max-w-xl">
                    Bring faded, scratched, or blurry old photographs back to life with our premium AI restoration tool. Included in your Legacy Keeper plan.
                  </p>
                </div>
                <Button variant="gold" className="relative z-10 shrink-0">Restore a Photo</Button>
              </div>
            </SectionReveal>

            {/* Toolbar */}
            <SectionReveal delay={150} className="flex justify-between items-center mb-4 border-b border-mist pb-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage text-xs font-inter font-medium bg-mist/30">Recent</Button>
                <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage/60 text-xs font-inter font-medium hover:bg-mist/30">A-Z</Button>
              </div>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-heritage/60 text-xs font-inter font-medium hover:bg-mist/30">
                <Filter className="w-4 h-4 mr-1" /> Filter
              </Button>
            </SectionReveal>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {/* Item 1 - Photo */}
              <SectionReveal delay={200}>
                <div className="group border border-mist rounded-sm bg-parchment/20 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button className="bg-white/80 p-1 rounded-sm text-heritage hover:bg-white"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <div className="aspect-square relative bg-mist/30 flex items-center justify-center p-2">
                    <div className="w-full h-full relative border-4 border-white shadow-sm rotate-[-2deg] transition-transform group-hover:rotate-0">
                      <Image src="/images/hero_family.png" alt="Family" fill className="object-cover" />
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="font-inter text-sm font-bold text-heritage truncate">William & Martha Wedding</p>
                    <p className="font-inter text-xs text-heritage/60">1919 • Photo</p>
                  </div>
                </div>
              </SectionReveal>

              {/* Item 2 - Document */}
              <SectionReveal delay={250}>
                <div className="group border border-mist rounded-sm bg-parchment/20 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button className="bg-white/80 p-1 rounded-sm text-heritage hover:bg-white"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <div className="aspect-square relative bg-mist/10 flex items-center justify-center">
                    <FileText className="w-16 h-16 text-sepia/40" />
                  </div>
                  <div className="p-3">
                    <p className="font-inter text-sm font-bold text-heritage truncate">1911 Census Return</p>
                    <p className="font-inter text-xs text-heritage/60">1911 • Document</p>
                  </div>
                </div>
              </SectionReveal>

              {/* Item 3 - Restored Photo */}
              <SectionReveal delay={300}>
                <div className="group border border-mist rounded-sm bg-parchment/20 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button className="bg-white/80 p-1 rounded-sm text-heritage hover:bg-white"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <div className="absolute top-2 left-2 z-10">
                    <span className="bg-gold text-white text-[10px] px-1.5 py-0.5 rounded-sm font-inter font-bold flex items-center">
                      <Sparkles className="w-3 h-3 mr-0.5" /> AI Restored
                    </span>
                  </div>
                  <div className="aspect-square relative bg-mist/30 flex items-center justify-center p-2">
                    <div className="w-full h-full relative border-4 border-white shadow-sm rotate-[1deg] transition-transform group-hover:rotate-0">
                      <Image src="/images/path_stories.png" alt="Portrait" fill className="object-cover grayscale" />
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="font-inter text-sm font-bold text-heritage truncate">Portrait of Arthur</p>
                    <p className="font-inter text-xs text-heritage/60">1942 • Photo</p>
                  </div>
                </div>
              </SectionReveal>
              
              {/* Item 4 - Audio */}
              <SectionReveal delay={350}>
                <div className="group border border-mist rounded-sm bg-parchment/20 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button className="bg-white/80 p-1 rounded-sm text-heritage hover:bg-white"><MoreVertical className="w-4 h-4" /></button>
                  </div>
                  <div className="aspect-square relative bg-mist/10 flex items-center justify-center">
                    <Music className="w-16 h-16 text-sepia/40" />
                  </div>
                  <div className="p-3">
                    <p className="font-inter text-sm font-bold text-heritage truncate">Thomas Interview Pt1</p>
                    <p className="font-inter text-xs text-heritage/60">2023 • Audio</p>
                  </div>
                </div>
              </SectionReveal>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
