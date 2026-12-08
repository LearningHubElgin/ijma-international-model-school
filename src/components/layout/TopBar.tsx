import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { siteConfig } from '@/content/site.config';
import { Container } from '@/components/ui/Container';

export function TopBar() {
  return (
    <div className="hidden md:block bg-[#0A5C36] text-white text-xs font-sans py-2.5 border-b border-emerald-900/40">
      <Container size="wide">
        <div className="flex items-center justify-between">
          {/* Left Contact Details & Location */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center gap-1.5 text-white/90 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>Kolkata – 700046</span>
            </div>

            <a
              href={`tel:${siteConfig.contact.primaryPhone}`}
              className="flex items-center gap-2 hover:text-[#F5A623] transition-colors text-white font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{siteConfig.contact.phones.join(' / ')}</span>
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-2 hover:text-[#F5A623] transition-colors text-white font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>

          {/* Right Social Links & Arabic Motto */}
          <div className="flex items-center space-x-4">
            <span
              dir="rtl"
              lang="ar"
              className="text-[#FCD34D] font-bold text-base xl:text-[18px] leading-none hidden lg:inline tracking-normal drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]"
            >
              {siteConfig.school.arabicMotto}
            </span>
            <span className="text-white/60 hidden lg:inline">•</span>
            <div className="flex items-center space-x-2">
              <span className="text-white/90 font-medium mr-1">Follow Us:</span>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#0A5C36] hover:scale-110 transition-transform duration-200 shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-3 h-3 fill-[#0A5C36]" />
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#0A5C36] hover:scale-110 transition-transform duration-200 shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="w-3 h-3" />
              </a>

              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#0A5C36] hover:scale-110 transition-transform duration-200 shadow-sm"
                aria-label="YouTube"
              >
                <svg
                  className="w-3.5 h-3.5 fill-[#0A5C36]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
