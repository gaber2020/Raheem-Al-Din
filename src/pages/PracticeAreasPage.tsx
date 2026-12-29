import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function PracticeAreasPage() {
  const categories = ['الكل', ...Array.from(new Set(siteConfig.practiceAreas.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState('الكل');

  const filtered =
    activeCategory === 'الكل'
      ? siteConfig.practiceAreas
      : siteConfig.practiceAreas.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Page Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E5E0D8] items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-[13px] font-medium text-[#9A6B4C]">التخصصات والمرافعات</p>
          <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022] leading-[1.25]">
            دليل الخدمات القانونية والاستشارية
          </h1>
          <p className="text-[16px] text-[#5A564E] max-w-2xl leading-[1.85]">
            تُدار هذه القائمة مركزياً عبر ملف الإعدادات لتسهيل تعديلها وتخصيصها. يرجى ملاحظة أن بعض التفاصيل الفرعية بانتظار الاعتماد النهائي من إدارة المكتب.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-left">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors"
          >
            <span>احجز استشارة عامة</span>
            <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Interactive Category Filter */}
      <div
        role="group"
        aria-label="تصفية التخصصات"
        className="flex flex-wrap items-center gap-2 py-8 border-b border-[#E5E0D8]"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1B3022] text-[#FAF9F6] border-[#1B3022]'
                  : 'bg-transparent text-[#5A564E] border-[#E5E0D8] hover:border-[#1B3022] hover:text-[#1B3022]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Practice Area Editorial Rows */}
      <div className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
        {filtered.map((area, idx) => (
          <Reveal key={area.slug} delayMs={idx * 50}>
            <article className="py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 overflow-hidden border border-[#E5E0D8] bg-[#F3F0EA] aspect-[4/3]">
                <Link to={`/practice-areas/${area.slug}`} className="block w-full h-full group">
                  <SafeImage
                    src={area.image}
                    alt={area.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-[12px] text-[#5A564E] flex flex-wrap items-center gap-2">
                    <span className="text-[#9A6B4C] font-semibold tabular-nums">{area.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{area.category}</span>
                    {area.pendingApproval && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>بانتظار اعتماد الصياغة النهائية</span>
                      </>
                    )}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B3022] leading-snug">
                    <Link
                      to={`/practice-areas/${area.slug}`}
                      className="hover:text-[#9A6B4C] transition-colors"
                    >
                      {area.title}
                    </Link>
                  </h2>
                  <p className="text-[15px] text-[#5A564E] leading-[1.85] max-w-2xl">
                    {area.overview}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[14px] text-[#1C1C1C] pt-1">
                  {area.scope.map((item) => (
                    <li key={item} className="leading-relaxed">
                      — {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-[#E5E0D8]">
                  <Link
                    to={`/practice-areas/${area.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1B3022] hover:text-[#9A6B4C] transition-colors"
                  >
                    <span>عرض التفاصيل والمستندات المطلوبة</span>
                    <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `السلام عليكم مجموعة رحيم الدين للمحاماة، أرغب في حجز استشارة قانونية حول: ${area.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#9A6B4C] hover:text-[#1B3022] transition-colors"
                  >
                    <span>استشارة واتساب</span>
                    <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
