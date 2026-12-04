import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  href?: string;
}

export function BrandLogo({
  variant = "light",
  compact = false,
  href = "/",
}: BrandLogoProps) {
  const inkColor = variant === "dark" ? "#F7F4EE" : "#1E1D1A";
  const mutedColor = variant === "dark" ? "#A67C4E" : "#6F6A61";

  const content = (
    <div className="inline-flex items-center gap-3.5 select-none group">
      {/* Hairline Geometric Interlocking "CC" Monogram (1.25px stroke, flat, 0px aesthetic) */}
      <svg
        width="44"
        height="28"
        viewBox="0 0 44 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-opacity duration-500 group-hover:opacity-80"
      >
        {/* Left C */}
        <path
          d="M20.5 6.2C18.7 4.4 16.2 3.3 13.4 3.3C7.8 3.3 3.3 8.1 3.3 14C3.3 19.9 7.8 24.7 13.4 24.7C16.2 24.7 18.7 23.6 20.5 21.8"
          stroke={inkColor}
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        {/* Right interlocking C */}
        <path
          d="M40.7 6.2C38.9 4.4 36.4 3.3 33.6 3.3C28 3.3 23.5 8.1 23.5 14C23.5 19.9 28 24.7 33.6 24.7C36.4 24.7 38.9 23.6 40.7 21.8"
          stroke={inkColor}
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        {/* Interlocking geometric bridge */}
        <path
          d="M27.2 7.4C25.5 5.1 22.9 3.6 19.9 3.6C14.7 3.6 10.5 8.3 10.5 14C10.5 19.7 14.7 24.4 19.9 24.4C22.9 24.4 25.5 22.9 27.2 20.6"
          stroke="#A67C4E"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        {/* Subtle vertical architectural tick */}
        <line
          x1="22"
          y1="1.5"
          x2="22"
          y2="26.5"
          stroke={inkColor}
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-[17px] sm:text-[19px] tracking-[0.14em] uppercase font-normal"
          style={{ color: inkColor }}
        >
          Cathy’s Crafts
        </span>
        {!compact && (
          <span
            className="text-[9px] sm:text-[10px] tracking-[0.26em] uppercase mt-1.5 font-normal"
            style={{ color: mutedColor }}
          >
            DAVAO · EST. OUTDOOR ATELIER
          </span>
        )}
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="Cathy's Crafts Davao Home">
      {content}
    </Link>
  );
}

