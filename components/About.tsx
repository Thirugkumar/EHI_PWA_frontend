"use client";

import React from "react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              About{" "}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Tourist Guide
              </span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Tourist Guide is a premium digital companion designed for modern explorers. Our mission is to bridge the gap between travelers and authentic local experiences. Whether you are looking for hidden nature trails, historical monuments, local culinary delights, or convenient accommodation advice, we bring them straight to your fingertips.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Equipped with offline capabilities, our Progressive Web App ensures you never lose access to your travel plans, maps, and recommended guides—even when hiking deep in mountains or exploring islands with zero connectivity. We empower you to travel with confidence, security, and curiosity.
            </p>
            <div className="mt-8 flex gap-6">
              <div>
                <span className="block text-3xl font-extrabold text-teal-600">10k+</span>
                <span className="text-sm text-gray-500 font-medium">Happy Travelers</span>
              </div>
              <div className="border-l border-gray-200 pl-6">
                <span className="block text-3xl font-extrabold text-teal-600">500+</span>
                <span className="text-sm text-gray-500 font-medium">Expert Guides</span>
              </div>
              <div className="border-l border-gray-200 pl-6">
                <span className="block text-3xl font-extrabold text-teal-600">4.9/5</span>
                <span className="text-sm text-gray-500 font-medium font-semibold">User Rating</span>
              </div>
            </div>
          </div>

          {/* Decorative Visual element */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-3xl transform rotate-3 scale-95 opacity-10 blur-xl pointer-events-none" />
            <div className="relative bg-gradient-to-tr from-teal-50 to-emerald-50 border border-teal-100 p-8 sm:p-12 rounded-3xl shadow-sm">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 bg-teal-600 text-white rounded-xl shadow-sm h-12 w-12 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Install as App</h4>
                    <p className="text-gray-500 mt-1 text-sm">Add our application directly to your home screen with a single click. No app store required.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-3 bg-teal-600 text-white rounded-xl shadow-sm h-12 w-12 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Go Completely Offline</h4>
                    <p className="text-gray-500 mt-1 text-sm">Access previously loaded pages and core guides even when your mobile connection drops.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-3 bg-teal-600 text-white rounded-xl shadow-sm h-12 w-12 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Get Smart Push Alerts</h4>
                    <p className="text-gray-500 mt-1 text-sm">Receive instant notifications for security tips, itinerary changes, and weather alerts directly on your device.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
