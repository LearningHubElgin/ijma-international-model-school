import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site.config';
import { Quote, ArrowLeft, Phone, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: "Principal's Talk | Dr. Sarfraz Adi | IJMA International Model School Kolkata",
  description:
    "Read the inspiring message in English and Arabic from Dr. Sarfraz Adi, Chief Administrator of IJMA International Model School, Topsia, Kolkata.",
};

export default function PrincipalTalkPage() {
  const { principalTalk } = siteConfig;

  return (
    <main className="flex-1">
      <InnerPageBanner
        title="Principal's Talk"
        badge="Leadership & Educational Vision"
        breadcrumbs={[
          { label: 'About Us', href: '/about-us' },
          { label: "Principal's Talk" },
        ]}
      />

      <Section bg="white" className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="bg-[#F8FAF9] rounded-3xl p-5 sm:p-8 lg:p-12 border border-emerald-100 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Portrait Column */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-2 ring-[#0A5C36]/20">
                    <Image
                      src={principalTalk.photo}
                      alt={principalTalk.name}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 340px, 380px"
                    />
                  </div>

                  {/* Name & Designation Card */}
                  <div className="mt-5 text-center bg-white rounded-2xl px-6 py-4 shadow-sm border border-emerald-100 w-full max-w-[340px]">
                    <h2 className="text-xl sm:text-2xl font-black text-[#0A5C36]">
                      {principalTalk.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-1 leading-snug">
                      {principalTalk.role}
                    </p>
                  </div>
                </div>

                {/* Message Column (English + Arabic) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#0A5C36]">
                    <Sparkles className="w-4 h-4 text-[#F5A623]" />
                    <span>Message from the Chief Administrator</span>
                  </div>

                  {/* English Message Card */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 border border-emerald-100 shadow-sm relative">
                    <Quote className="w-8 h-8 text-[#10B981]/30 mb-3" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a6375] block mb-2">
                      English
                    </span>
                    <blockquote className="text-base sm:text-xl font-bold text-gray-900 leading-relaxed">
                      &ldquo;{principalTalk.englishMessage}&rdquo;
                    </blockquote>
                  </div>

                  {/* Arabic Message Card */}
                  <div
                    dir="rtl"
                    lang="ar"
                    className="bg-[#0A5C36] text-white rounded-2xl p-6 sm:p-8 shadow-md relative"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5A623] block mb-2 text-right">
                      العربية
                    </span>
                    <blockquote className="text-lg sm:text-2xl font-bold leading-loose text-white text-right">
                      &laquo;{principalTalk.arabicMessage}&raquo;
                    </blockquote>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button variant="outline" href="/about-us">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      <span>Back to About Us</span>
                    </Button>
                    <Button variant="primary" href="/contact-us">
                      <Phone className="w-4 h-4 mr-2" />
                      <span>Contact Campus</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
