import React from 'react';
import { Metadata } from 'next';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site.config';
import {
  Shirt,
  GraduationCap,
  Clock,
  CalendarDays,
  Info,
  ArrowLeft,
  ShieldCheck,
  FileText,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'School Uniform, Age Group & Schedule | IJMA International Model School Topsia Kolkata',
  description:
    'Official School Uniform dress code for Boys & Girls, Age Group criteria (Nursery to Class XII), and daily & Friday School Schedule timings at IJMA International Model School, Topsia, Kolkata.',
};

export default function UniformSchedulePage() {
  const { uniform, ageGroups, schedule, fridaySchedule } =
    siteConfig.uniformAndSchedule;

  return (
    <main className="flex-1">
      <InnerPageBanner
        title="School Uniform, Age & Schedule"
        badge="Dress Code, Eligibility & Timings"
        breadcrumbs={[
          { label: 'Campus Life', href: '/campus-life' },
          { label: 'Uniform, Age & Schedule' },
        ]}
        bgImage="/assets/ijma/photos/primary-classroom-smiling.jpg"
      />

      {/* 1. School Uniform Section */}
      <Section bg="white" className="pb-10 sm:pb-14">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#0A5C36]">
                <Shirt className="w-4 h-4" />
                <span>Official Dress Code</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-black">
                School Uniform
              </h2>
            </div>

            {/* Office Availability Notice */}
            <div className="mb-6 sm:mb-8 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 shadow-xs">
              <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-medium leading-relaxed">
                {uniform.note}
              </p>
            </div>

            {/* Boys & Girls Uniform Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Boys */}
              <div className="bg-[#0A5C36] text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Shirt className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#86EFAC] block">
                      Dress Code
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">BOYS</h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-emerald-50 font-medium leading-relaxed bg-white/10 rounded-2xl px-4 py-3 border border-white/10">
                  {uniform.boys}
                </p>
              </div>

              {/* Girls */}
              <div className="bg-[#0a6375] text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Shirt className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-200 block">
                      Dress Code
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">GIRLS</h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-teal-50 font-medium leading-relaxed bg-white/10 rounded-2xl px-4 py-3 border border-white/10">
                  {uniform.girls}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Age Group Criteria & School Schedule */}
      <Section bg="peach" className="pt-10 sm:pt-14 pb-16 sm:pb-24">
        <Container>
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left: Age Group Criteria (Nursery to Class XII) */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-emerald-100">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#0A5C36] flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A5C36] block">
                    Admission Eligibility
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-black">
                    Age Group (Class-Wise)
                  </h2>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-100">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0A5C36] text-white text-xs sm:text-sm uppercase tracking-wider">
                      <th className="py-3 px-4 font-bold">Class</th>
                      <th className="py-3 px-4 font-bold text-right">Age</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                    {ageGroups.map((item, idx) => (
                      <tr
                        key={item.className}
                        className={
                          idx % 2 === 0
                            ? 'bg-white hover:bg-emerald-50/40'
                            : 'bg-[#F8FAF9] hover:bg-emerald-50/40'
                        }
                      >
                        <td className="py-2.5 px-4 font-bold text-gray-900">
                          {item.className}
                        </td>
                        <td className="py-2.5 px-4 font-extrabold text-[#0A5C36] text-right">
                          {item.age}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: School Schedule & Timings */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-emerald-100">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#0a6375] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a6375] block">
                      Daily Timings
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-black">
                      School Schedule
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {schedule.map((slot) => (
                    <div
                      key={slot.className}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#F8FAF9] border border-gray-100 hover:border-[#0A5C36]/30 transition-colors"
                    >
                      <span className="text-xs sm:text-sm font-extrabold text-gray-900 tracking-wide">
                        {slot.className}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A5C36] bg-emerald-50 px-3 py-1 rounded-full self-start sm:self-auto">
                        {slot.timing}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Friday Special Schedule */}
                <div className="mt-6 rounded-2xl bg-[#0A5C36] text-white p-4 sm:p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-[#F5A623] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-2">
                    <CalendarDays className="w-4 h-4" />
                    <span>Friday Timing</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/10 rounded-xl px-4 py-3 border border-white/15">
                    <span className="text-xs sm:text-sm font-bold text-white">
                      ({fridaySchedule.className})
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#86EFAC]">
                      {fridaySchedule.timing}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Navigation Card */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-emerald-100 flex flex-col gap-3">
                <h3 className="text-base sm:text-lg font-bold text-black">
                  Related Campus Information
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    href="/campus-life/general-rules"
                    className="text-xs sm:text-sm"
                  >
                    <ShieldCheck className="w-4 h-4 mr-1.5" />
                    <span>General Rules</span>
                  </Button>
                  <Button
                    variant="outline"
                    href="/admissions/application-form"
                    className="text-xs sm:text-sm"
                  >
                    <FileText className="w-4 h-4 mr-1.5" />
                    <span>Apply for Admission</span>
                  </Button>
                  <Button
                    variant="outline"
                    href="/campus-life"
                    className="text-xs sm:text-sm"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1.5" />
                    <span>Campus Life</span>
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
