import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface LegalPageProps {
  pageKey: 'privacy' | 'terms' | 'disclaimer';
}

export function LegalPage({ pageKey }: LegalPageProps) {
  const doc = siteConfig.legalPages[pageKey];

  return (
    <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5A564E] hover:text-[#1B3022] transition-colors"
        >
          <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          <span>العودة إلى الرئيسية</span>
        </Link>
      </div>

      <header className="pb-10 border-b border-[#E5E0D8] space-y-4">
        <p className="text-[13px] text-[#9A6B4C] font-medium">{doc.updated}</p>
        <h1 className="editorial-headline text-3xl sm:text-5xl font-bold text-[#1B3022] leading-[1.3]">
          {doc.title}
        </h1>
        <p className="text-[16px] text-[#5A564E] leading-[1.9]">{doc.intro}</p>
      </header>

      <div className="divide-y divide-[#E5E0D8]">
        {doc.sections.map((section) => (
          <section key={section.heading} className="py-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#1B3022]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[15px] text-[#1C1C1C]/90 leading-[1.95]">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="pt-8 mt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-6 text-[13px] text-[#5A564E]">
        <Link to="/privacy" className="hover:text-[#1B3022] transition-colors">
          سياسة الخصوصية
        </Link>
        <Link to="/terms" className="hover:text-[#1B3022] transition-colors">
          شروط الاستخدام
        </Link>
        <Link to="/إخلاء المسؤولية" className="hover:text-[#1B3022] transition-colors">
          إخلاء المسؤولية
        </Link>
      </div>
    </div>
  );
}
