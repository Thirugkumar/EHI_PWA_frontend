"use client";

import React from "react";

interface HeroProps {
  onGetStarted: () => void;
  onLearnMore: () => void;
}

export default function Hero({ onGetStarted, onLearnMore }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 scale-105"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-900/50 to-gray-950/80" />

      {/* Hero Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Explore{" "}
          <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Amazing Destinations
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-2xl text-gray-200 max-w-3xl mx-auto font-medium">
          Discover the best places, local experiences, and travel guides.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 active:scale-95 text-lg"
          >
            Get Started
          </button>
          <button
            onClick={onLearnMore}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/30 backdrop-blur-md transition-all hover:scale-105 active:scale-95 text-lg"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Decorative Wave/Fade bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
    </section>
  );
}
