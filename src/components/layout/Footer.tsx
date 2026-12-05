import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { schoolConfig } from "@/config/schoolInfo";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-school-950 text-slate-300 border-t border-school-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
        {/* Compact Essential School Info Row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-school-900/90">
          {/* School Logo & Name */}
          <Link
            href="/"
            className="group flex items-center gap-3.5 focus:outline-none"
            aria-label={`${schoolConfig.name} - Home`}
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/school/school-logo.jpg"
                alt={`${schoolConfig.name} Logo`}
                fill
                sizes="48px"
                unoptimized
                className="object-cover"
              />
            </div>
            <div>
              <span className="block font-heading font-bold text-sm sm:text-base text-white tracking-tight leading-snug">
                {schoolConfig.name}
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-school-300">
                {schoolConfig.motto}
              </span>
            </div>
          </Link>

          {/* Essential Contact Details */}
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-x-6 sm:gap-y-2 text-xs sm:text-sm text-slate-300">
            <div className="flex items-start sm:items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
              <span>Ripponpet, Hosanagara Taluk, Shimoga - 577426</span>
            </div>

            <a
              href={`tel:${schoolConfig.contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-school-400 shrink-0" />
              <span>{schoolConfig.contact.displayPhone}</span>
            </a>

            <a
              href={`mailto:${schoolConfig.contact.email}`}
              className="flex items-center gap-2 hover:text-white transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-school-400 shrink-0" />
              <span>{schoolConfig.contact.email}</span>
            </a>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-5 text-center sm:text-left text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {schoolConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
