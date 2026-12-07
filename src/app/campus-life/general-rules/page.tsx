import React from 'react';
import { Metadata } from 'next';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site.config';
import {
  ShieldCheck,
  Clock,
  IdCard,
  SmartphoneNfc,
  BookOpenCheck,
  ArrowLeft,
  Phone,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'General Rules & Code of Conduct | IJMA International Model School Topsia Kolkata',
  description:
    'Official General Rules, discipline guidelines, attendance policy, uniform standards, and parent-school handbook for IJMA International Model School, Topsia, Kolkata.',
};

export default function GeneralRulesPage() {
  const rules = siteConfig.generalRules || [];

  const keyPillars = [
    {
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A5C36]" />,
      title: '80% Attendance',
      subtitle: 'Mandatory for Annual Exams',
      bg: 'bg-emerald-50 border-emerald-200/70',
    },
    {
      icon: <IdCard className="w-5 h-5 sm:w-6 sm:h-6 text-[#0a6375]" />,
      title: 'Uniform & ID Card',
      subtitle: 'Compulsory every school day',
      bg: 'bg-teal-50 border-teal-200/70',
    },
    {
      icon: <SmartphoneNfc className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />,
      title: 'No Mobile Phones',
      subtitle: 'Strictly prohibited on campus',
      bg: 'bg-amber-50 border-amber-200/70',
    },
    {
      icon: <BookOpenCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A5C36]" />,
      title: 'Daily Diary & PTM',
      subtitle: 'Active parent-teacher cooperation',
      bg: 'bg-emerald-50 border-emerald-200/70',
    },
  ];

  return (
    <main className="flex-1">
      <InnerPageBanner
        title="General Rules & Code of Conduct"
        badge="Discipline, Punctuality & Islamic Adab"
        breadcrumbs={[
          { label: 'Campus Life', href: '/campus-life' },
          { label: 'General Rules' },
        ]}
        bgImage="/assets/ijma/photos/primary-classroom-students.jpg"
      />

      {/* Key Highlights Strip */}
      <Section bg="white" className="pb-6 sm:pb-10">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#0A5C36]">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Student & Parent Handbook</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-black leading-tight">
              Maintaining Excellence Through Order & Discipline
            </h2>
            <p className="text-body text-sm sm:text-base leading-relaxed">
              At IJMA International Model School, Topsia, Kolkata, strong academic growth goes hand in hand with Islamic etiquette (Adab), punctuality, cleanliness, and close cooperation between parents and teachers.
            </p>
          </div>

          {/* 4 Key Pillars - 2x2 on mobile, 4-col on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 max-w-5xl mx-auto">
            {keyPillars.map((pillar) => (
              <div
                key={pillar.title}
                className={`rounded-2xl p-3.5 sm:p-5 border ${pillar.bg} flex flex-col items-center text-center shadow-xs`}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2.5">
                  {pillar.icon}
                </div>
                <h3 className="text-xs sm:text-base font-bold text-gray-900 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-gray-600 mt-0.5 leading-snug">
                  {pillar.subtitle}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Complete 18 Rules Grid */}
      <Section bg="peach" className="pt-10 sm:pt-14 pb-16 sm:pb-24">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-bubblegum text-[#0A5C36] text-base sm:text-lg uppercase tracking-wide block">
                  School Guidelines
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-black mt-1">
                  All {rules.length} General Rules
                </h2>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#0A5C36] bg-white px-4 py-2 rounded-full border border-emerald-200 self-start sm:self-auto shadow-xs">
                Academic Session • Topsia, Kolkata
              </span>
            </div>

            {/* Responsive Cards Grid: 1 col on mobile, 2 cols on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
              {rules.map((rule) => (
                <div
                  key={rule.number}
                  className="group bg-white rounded-2xl p-4 sm:p-6 border border-emerald-100/80 shadow-sm hover:shadow-md hover:border-[#0A5C36]/40 transition-all duration-200 flex items-start gap-3.5 sm:gap-4"
                >
                  {/* Number Badge */}
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#0A5C36] group-hover:bg-[#10B981] text-white font-black text-sm sm:text-base flex items-center justify-center flex-shrink-0 shadow-xs transition-colors duration-200">
                    {String(rule.number).padStart(2, '0')}
                  </div>

                  {/* Rule Details */}
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0a6375] bg-teal-50 px-2.5 py-0.5 rounded-full mb-1.5">
                      {rule.category}
                    </span>
                    <p className="text-gray-800 text-xs sm:text-[14.5px] leading-relaxed font-medium">
                      {rule.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Parent Cooperation Notice & Actions */}
            <div className="mt-10 sm:mt-14 bg-[#0A5C36] text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-[#86EFAC] text-xs sm:text-sm font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Parent & Guardian Commitment</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                    Need Clarification on School Guidelines or Leave Applications?
                  </h3>
                  <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
                    Please contact the school administration office during working hours ({siteConfig.contact.hours}) or call us at{' '}
                    <a
                      href={`tel:${siteConfig.contact.primaryPhone}`}
                      className="font-bold text-[#F5A623] underline underline-offset-2"
                    >
                      {siteConfig.contact.phones.join(' / ')}
                    </a>
                    .
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                  <Button
                    variant="outline"
                    href="/campus-life"
                    className="border-white/40 text-white hover:bg-white hover:text-[#0A5C36] justify-center"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    <span>Back to Campus Life</span>
                  </Button>
                  <Button
                    variant="primary"
                    href="/contact-us"
                    className="bg-[#10B981] hover:bg-[#059669] text-white justify-center"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    <span>Contact Office</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
