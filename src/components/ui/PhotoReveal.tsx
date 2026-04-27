"use client";

import React from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

interface PhotoRevealProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  containerClassName?: string;
}

export function PhotoReveal({
  src,
  alt,
  width,
  height,
  fill,
  className,
  containerClassName,
}: PhotoRevealProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-parchment transition-all duration-2000 ease-in-out",
        inView ? "animate-film-develop" : "opacity-0 blur-md",
        containerClassName
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        fill={fill}
        className={cn("object-cover", className)}
      />
      <div className="absolute inset-0 bg-sepia/5 mix-blend-multiply pointer-events-none" />
    </div>
  );
}
