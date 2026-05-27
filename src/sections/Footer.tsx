import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#0f1923] pt-[100px] pb-12">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <svg
              width="40"
              height="40"
              viewBox="0 0 28 28"
              fill="none"
              className="text-white"
            >
              <path d="M4 4L14 14L4 24V4Z" fill="currentColor" />
              <path d="M24 4L14 14L24 24V4Z" fill="currentColor" opacity="0.6" />
            </svg>
            <span className="text-white font-oswald font-bold text-lg tracking-wider">
              RIOT GAMES
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {['Twitter', 'YouTube', 'Instagram', 'Discord', 'TikTok'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/50 hover:text-white transition-colors"
                aria-label={social}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {social === 'Twitter' && (
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  )}
                  {social === 'YouTube' && (
                    <>
                      <path d="M2.5 17a24.12 24.12 0 0 0 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 0 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                      <path d="m10 15 5-3-5-3z" />
                    </>
                  )}
                  {social === 'Instagram' && (
                    <>
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </>
                  )}
                  {social === 'Discord' && (
                    <>
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <path d="M8 8a8 8 0 0 1 8 0" />
                      <path d="M8 16a8 8 0 0 0 8 0" />
                    </>
                  )}
                  {social === 'TikTok' && (
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  )}
                </svg>
              </a>
            ))}
          </div>

          {/* Language */}
          <button className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
            <Globe className="w-4 h-4" />
            <span>ENGLISH</span>
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/10 mb-8" />

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {['Privacy Notice', 'Terms of Service', 'Cookie Policy', 'Legal'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/50 hover:text-white text-xs uppercase tracking-wider transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-center text-white/30 text-xs">
          &copy; 2024 Riot Games, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
