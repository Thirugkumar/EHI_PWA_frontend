"use client";

import React, { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Update UI notify the user they can install the PWA
      setIsVisible(true);
      console.log("[InstallPrompt] beforeinstallprompt event fired");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Check if app is already installed/launched standalone
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsVisible(false);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Await the user's response to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`[InstallPrompt] User response to install prompt: ${outcome}`);

    // We've used the prompt, and can't use it again, clear it
    setDeferredPrompt(null);
    setIsVisible(false);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-50 bg-white border border-teal-100 rounded-2xl shadow-2xl p-5 flex flex-col gap-4 animate-bounce-short">
      <div className="flex gap-4">
        {/* App Logo Indicator */}
        <div className="h-12 w-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0 text-teal-600 font-bold">
          TG
        </div>
        <div>
          <h4 className="text-base font-bold text-gray-900">Install Tourist Guide</h4>
          <p className="text-xs text-gray-500 mt-1">
            Install our app on your device for offline support and native experience.
          </p>
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          onClick={handleDismiss}
          className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 transition-colors"
        >
          Later
        </button>
        <button
          onClick={handleInstallClick}
          className="px-5 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-md hover:shadow-teal-500/20 transition-all hover:scale-105 active:scale-95"
        >
          Install Now
        </button>
      </div>
    </div>
  );
}
