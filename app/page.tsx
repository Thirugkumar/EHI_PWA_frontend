"use client";

import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import PushManager from "../components/PushManager";
import About from "../components/About";
import Footer from "../components/Footer";
import InstallPrompt from "../components/InstallPrompt";

export default function Home() {
  // Register service worker on mount
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("[PWA] Service Worker registered successfully:", registration.scope);
        })
        .catch((error) => {
          console.error("[PWA] Service Worker registration failed:", error);
        });
    }
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased text-gray-900">
      {/* Navigation */}
      <Navbar onGetStarted={() => scrollToSection("push-notifications")} />

      {/* Hero Cover */}
      <Hero
        onGetStarted={() => scrollToSection("push-notifications")}
        onLearnMore={() => scrollToSection("services")}
      />

      {/* Services Section */}
      <Services />

      {/* Web Push Testing Playground */}
      <PushManager />

      {/* About Section */}
      <About />

      {/* Footer */}
      <Footer />

      {/* Custom Install App Prompt */}
      <InstallPrompt />
    </div>
  );
}

