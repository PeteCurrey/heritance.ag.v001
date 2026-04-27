"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, BookOpen, Search, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navigation = [
  { name: "Research Hub", href: "/research" },
  { name: "Legacy Vault", href: "/legacy-vault" },
  { name: "Story Creator", href: "/story-creator" },
  { name: "Archive", href: "/archive" },
  { name: "Book Shop", href: "/book-shop" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4",
        isScrolled
          ? "bg-warm-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-heritage flex items-center justify-center rounded-sm transition-transform group-hover:rotate-3">
              <span className="text-warm-white font-playfair text-xl font-bold">H</span>
            </div>
            <span className="text-heritage font-playfair text-2xl font-bold tracking-tight">
              Heritance
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-inter font-medium transition-colors hover:text-sepia",
                  pathname === item.href ? "text-sepia" : "text-heritage/80"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/login" className="text-sm font-inter font-medium text-heritage hover:text-sepia transition-colors">
              Sign In
            </Link>
            <Button variant="gold" size="sm">
              Start Free Trial
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-heritage hover:text-sepia transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 top-[72px] bg-warm-white z-40 lg:hidden transition-transform duration-500 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-6 space-y-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-2xl font-playfair text-heritage hover:text-sepia transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-6 border-t border-mist space-y-4">
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-lg font-inter text-heritage"
            >
              Sign In
            </Link>
            <Button variant="gold" className="w-full">
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
