"use client";

import React from "react";

export function AnimatedTree() {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
    >
      {/* Root to Generation 1 */}
      <path
        d="M400 550V400"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
      />
      
      {/* Generation 1 to Generation 2 */}
      <path
        d="M400 400H200V300"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "0.5s" }}
      />
      <path
        d="M400 400H600V300"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "0.5s" }}
      />

      {/* Generation 2 to Generation 3 */}
      <path
        d="M200 300H100V200"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "1s" }}
      />
      <path
        d="M200 300H300V200"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "1s" }}
      />
      <path
        d="M600 300H500V200"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "1.2s" }}
      />
      <path
        d="M600 300H700V200"
        stroke="#C9A050"
        strokeWidth="2"
        strokeDasharray="1000"
        className="animate-tree-grow"
        style={{ animationDelay: "1.2s" }}
      />

      {/* Nodes */}
      <circle cx="400" cy="400" r="4" fill="#C9A050" className="animate-pulse" />
      <circle cx="200" cy="300" r="4" fill="#C9A050" className="animate-pulse" />
      <circle cx="600" cy="300" r="4" fill="#C9A050" className="animate-pulse" />
    </svg>
  );
}
