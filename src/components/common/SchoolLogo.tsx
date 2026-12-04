import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SchoolLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  logoOnly?: boolean;
  className?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  variant = "dark",
  size = "md",
  showTagline = true,
  logoOnly = false,
  className,
}) => {
  const isLight = variant === "light";

  if (logoOnly) {
    return (
      <Link
        href="/"
        className={cn(
          "group inline-flex items-center shrink-0 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-school-600 rounded-full",
          className
        )}
        aria-label="Mary Matha English Medium School, Ripponpet - Home"
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-full bg-white shrink-0 transition-transform duration-300 group-hover:scale-105",
            size === "sm" && "w-12 h-12",
            size === "md" && "w-14 h-14 sm:w-16 sm:h-16",
            size === "lg" && "w-20 h-20"
          )}
        >
          <Image
            src="/images/school/school-logo.jpg"
            alt="Mary Matha English Medium School, Ripponpet — Official Logo"
            fill
            sizes="(max-width: 640px) 56px, 64px"
            priority
            unoptimized
            className="object-cover"
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-3 transition-opacity focus:outline-none",
        className
      )}
      aria-label="Mary Matha English Medium School, Ripponpet - Home"
    >
      {/* Official School Emblem Crest */}
      <div
        className={cn(
          "relative overflow-hidden rounded-full bg-white shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105",
          size === "sm" && "w-10 h-10",
          size === "md" && "w-12 h-12",
          size === "lg" && "w-16 h-16"
        )}
      >
        <Image
          src="/images/school/school-logo.jpg"
          alt="Mary Matha English Medium School, Ripponpet — Official Logo"
          fill
          sizes="64px"
          unoptimized
          className="object-cover"
        />
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <span
          className={cn(
            "font-bold uppercase tracking-tight font-heading leading-tight",
            size === "sm" && "text-sm",
            size === "md" && "text-base sm:text-lg",
            size === "lg" && "text-xl sm:text-2xl",
            isLight ? "text-white" : "text-slate-900"
          )}
        >
          Mary Matha
          <span
            className={cn(
              "ml-1 font-semibold",
              isLight ? "text-school-200" : "text-school-700"
            )}
          >
            English Medium
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "text-[10px] sm:text-xs font-medium tracking-wide uppercase",
              isLight ? "text-school-300" : "text-slate-500"
            )}
          >
            Ripponpet, Shimoga • Light of Knowledge
          </span>
        )}
      </div>
    </Link>
  );
};
