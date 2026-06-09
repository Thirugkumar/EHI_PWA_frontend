"use client";

import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center space-x-2">
            <svg
              className="h-6 w-6 text-teal-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="font-bold text-white text-lg">Tourist Guide</span>
            <span className="text-gray-500 text-sm">
              &copy; {currentYear} Tourist Guide Inc. All rights reserved.
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-white transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.008 3.81.055.97.044 1.5.206 1.85.342.463.18.792.395 1.14.743.348.349.562.678.743 1.141.136.35.298.88.342 1.85.047 1.026.055 1.38.055 3.81 0 2.43-.008 2.784-.055 3.81-.044.97-.206 1.5-.342 1.85a3.398 3.398 0 01-.743 1.141 3.498 3.498 0 01-1.141.743c-.35.136-.88.298-1.85.342-1.026.047-1.38.055-3.81.055-2.43 0-2.784-.008-3.81-.055-.97-.044-1.5-.206-1.85-.342a3.408 3.408 0 01-1.14-.743 3.498 3.498 0 01-.743-1.141c-.136-.35-.298-.88-.342-1.85C2.007 15.216 2 14.862 2 12.43c0-2.43.007-2.784.055-3.81.044-.97.206-1.5.342-1.85.18-.463.395-.792.743-1.14.349-.348.678-.562 1.141-.743.35-.136.88-.298 1.85-.342 1.026-.047 1.38-.055 3.81-.055zm0 2.23c-2.407 0-2.693.009-3.642.052-.876.04-1.352.186-1.669.31-.418.163-.717.359-1.032.673-.314.315-.51.614-.673 1.032-.124.317-.27.793-.31 1.669-.043.949-.052 1.235-.052 3.642 0 2.407.009 2.693.052 3.642.04.876.186 1.352.31 1.669.163.418.359.717.673 1.032.315.314.614.51 1.032.673.317.124.793.27 1.669.31.949.043 1.235.052 3.642.052 2.407 0 2.693-.009 3.642-.052.876-.04 1.352-.186 1.669-.31.418-.163.717-.359 1.032-.673.314-.315.51-.614.673-1.032.124-.317.27-.793.31-1.669.043-.949.052-1.235.052-3.642 0-2.407-.009-2.693-.052-3.642-.04-.876-.186-1.352-.31-1.669-.163-.418-.359-.717-.673-1.032-.315-.314-.614-.51-1.032-.673-.317-.124-.793-.27-1.669-.31-.949-.043-1.235-.052-3.642-.052zm0 2.835a5.362 5.362 0 100 10.724 5.362 5.362 0 000-10.724zm0 8.494a3.132 3.132 0 110-6.264 3.132 3.132 0 010 6.264zm5.893-8.307a1.21 1.21 0 100-2.42 1.21 1.21 0 000 2.42z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-white transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 18.43" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
