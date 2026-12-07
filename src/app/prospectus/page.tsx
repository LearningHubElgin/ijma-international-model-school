import React from 'react';
import { Metadata } from 'next';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { FileText, Download, ExternalLink, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Prospectus (2026) & Handbill | IJMA International Model School Topsia Kolkata',
  description:
    'View and download the official IJMA International Model School Prospectus (2027 CC) and Admission Handbill (2026) for Topsia, Kolkata.',
};

export default function ProspectusPage() {
  const documents = [
    {
      id: 'prospectus-2027',
      badge: 'Official School Prospectus',
      title: 'IJMA School Prospectus (2027 Edition)',
      description:
        'Complete overview of IJMA International Model School — CBSE academic curriculum, Islamic Tarbiyah, STEM & Robotics labs, sports facilities, admission guidelines, and campus vision.',
      pdfUrl: '/assets/ijma/documents/prospectus-2027.pdf',
      downloadName: 'IJMA-Prospectus-2027.pdf',
      fileSize: 'PDF Document',
    },
    {
      id: 'handbill-2026',
      badge: 'Admission Information',
      title: 'Admission Handbill (2026)',
      description:
        'Quick-reference admission handbill highlighting key academic wings, facilities, age criteria, timings, and contact details for Topsia, Kolkata.',
      pdfUrl: '/assets/ijma/documents/handbill-2026.pdf',
      downloadName: 'IJMA-Handbill-2026.pdf',
      fileSize: 'PDF Document',
    },
  ];

  return (
    <main className="flex-1">
      <InnerPageBanner
        title="Prospectus (2026) & Handbill"
        badge="Official Admissions Brochures"
        breadcrumbs={[{ label: 'Prospectus (2026)' }]}
        bgImage="/assets/ijma/photos/students-building-robot-car.jpg"
      />

      <Section bg="white" className="py-12 sm:py-16 lg:py-20">
        <Container>
          {/* Intro Header */}
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#0A5C36]">
              <BookOpen className="w-4 h-4" />
              <span>Admissions & Academic Brochures</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-black leading-tight">
              Explore Our Official Prospectus & Handbill
            </h2>
            <p className="text-body text-sm sm:text-base leading-relaxed">
              Browse the complete school prospectus and admission handbill directly below, or download them as PDFs to read offline and share with your family.
            </p>
          </div>

          {/* Two PDF Cards */}
          <div className="max-w-5xl mx-auto space-y-10 sm:space-y-14">
            {documents.map((doc) => (
              <div
                key={doc.id}
                id={doc.id}
                className="bg-[#F8FAF9] rounded-3xl p-4 sm:p-8 border border-emerald-100 shadow-lg"
              >
                {/* Header & Action Buttons */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-emerald-100">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A5C36] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{doc.badge}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      {doc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#0A5C36] text-[#0A5C36] hover:bg-[#0A5C36] hover:text-white font-bold text-xs sm:text-sm transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Fullscreen</span>
                    </a>
                    <a
                      href={doc.pdfUrl}
                      download={doc.downloadName}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0A5C36] hover:bg-[#10B981] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Embedded PDF Viewer */}
                <div className="w-full rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-inner">
                  <iframe
                    src={`${doc.pdfUrl}#view=FitH`}
                    title={doc.title}
                    className="w-full h-[440px] sm:h-[620px] lg:h-[760px] border-0"
                  />
                </div>

                {/* Mobile Browser Fallback Note */}
                <p className="text-[11px] sm:text-xs text-gray-500 mt-3 text-center sm:text-left">
                  On mobile devices, if the inline preview does not scroll inside the frame, tap{' '}
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0A5C36] underline"
                  >
                    Open Fullscreen
                  </a>{' '}
                  or{' '}
                  <a
                    href={doc.pdfUrl}
                    download={doc.downloadName}
                    className="font-bold text-[#0A5C36] underline"
                  >
                    Download PDF
                  </a>
                  .
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
