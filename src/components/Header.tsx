"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ハンバーガータブ：右上固定 */}
      <div className="fixed top-6 right-0 z-50">
        {/* ドロワー：タブの下に展開 */}
        <div className={`absolute top-full right-0 -mt-2 w-60 rounded-bl-xl overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"}`} style={{ backgroundColor: "#414141" }}>
          <nav className="flex flex-col px-8 py-8 gap-5">
            <Link href="/" className="text-white font-bold text-xl tracking-wider hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }} onClick={() => setIsOpen(false)}>
              Top
            </Link>
            <Link href="/about-me" className="text-white font-bold text-xl tracking-wider hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }} onClick={() => setIsOpen(false)}>
              About Me
            </Link>
            <Link href="/works" className="text-white font-bold text-xl tracking-wider hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }} onClick={() => setIsOpen(false)}>
              Works
            </Link>
            <Link href="/strategy" className="text-white font-bold text-xl tracking-wider hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }} onClick={() => setIsOpen(false)}>
              Strategy
            </Link>
            <Link href="/contact" className="text-white font-bold text-xl tracking-wider hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }} onClick={() => setIsOpen(false)}>
              Contact Me
            </Link>

            <div className="border-t border-white/20 pt-5 flex gap-5">
              {/* Instagram */}
              <a href="https://www.instagram.com/yurumami_design/" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-70 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* LINE */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-white hover:opacity-70 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.03 2 11c0 3.12 1.67 5.88 4.24 7.65L5.5 22l3.27-1.7C9.78 20.75 10.87 21 12 21c5.52 0 10-4.03 10-9S17.52 2 12 2zm0 16c-.97 0-1.91-.15-2.79-.42l-.49-.16-2.08 1.08.55-2-.36-.44C5.3 14.9 4 13.03 4 11c0-4.41 3.58-8 8-8s8 3.59 8 8-3.58 8-8 8z" />
                </svg>
              </a>
            </div>
          </nav>
        </div>

        {/* タブボタン */}
        <button onClick={() => setIsOpen(!isOpen)} className="relative z-10 justify-between w-60 bg-white rounded-tl-xl rounded-bl-xl px-5 py-3 flex items-center gap-4 shadow-sm" aria-label="メニューを開く">
          <span className="font-extrabold tracking-wider text-xl" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            h.Tamami
          </span>
          <div className="flex flex-col gap-[5px]">
            <span className={`block h-[2px] w-6 bg-font-primary transition-all duration-300 origin-center ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] w-6 bg-font-primary transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block h-[2px] w-6 bg-font-primary transition-all duration-300 origin-center ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </div>
        </button>
      </div>
    </>
  );
}
