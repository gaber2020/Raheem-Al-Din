import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, Plus, Minus, Star } from 'lucide-react';
import { buildWhatsAppUrl, IMAGES, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const [expandedSlug, setExpandedSlug] = useState<string>(siteConfig.practiceAreas[0].slug);

  const toggleArea = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? '' : slug));
  };

  return (
    <div>
      {/* 1. Asymmetric Split Hero */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Right Column (Start in RTL): Editorial Headline & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div className="space-y-6">
              <p className="text-[13px] font-medium text-[#9A6B4C] flex flex-wrap items-center gap-2">
                <span>{siteConfig.city}</span>
                <span aria-hidden="true">·</span>
                <span>{siteConfig.district}</span>
                <span aria-hidden="true">·</span>
                <span>استشارات ومرافعات قانونية</span>
              </p>

              <h1
                className="editorial-headline font-bold text-[#1B3022] leading-[1.22]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)' }}
              >
                {siteConfig.firmName}
              </h1>

              <p className="text-[16px] sm:text-[17px] text-[#5A564E] max-w-xl leading-[1.85]">
                ممارسة قانونية هادئة ودقيقة تقوم على دراسة المستندات بعناية، وضوح الموقف النظامي، والتمثيل المهني أمام المحاكم والجهات المختصة مع حفظ تام للسرية والخصوصية.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>حجز استشارة عبر واتساب</span>
                  <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </a>

                <Link
                  to="/practice-areas"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-[14px] font-medium text-[#1B3022] border border-[#1B3022]/30 hover:border-[#1B3022] hover:bg-[#F3F0EA] transition-colors duration-200 whitespace-nowrap"
                >
                  استعراض الخدمات
                </Link>
              </div>
            </div>

            <div className="pt-10 lg:pt-14 mt-10 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#5A564E]">
              <p className="tabular-nums">{siteConfig.hours.summary}</p>
              <a
                href={siteConfig.contact.primaryPhoneHref}
                className="text-[#1B3022] font-medium hover:text-[#9A6B4C] transition-colors tabular-nums"
                dir="ltr"
              >
                {siteConfig.contact.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          {/* Left Column (End in RTL): Architectural Visual + Integrated Rating Panel */}
          <div className="lg:col-span-5 flex flex-col border border-[#E5E0D8] bg-[#F3F0EA]">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden">
              <SafeImage
                src={IMAGES.heroArchitecture}
                alt="مساحة استقبال معمارية هادئة داخل مجموعة رحيم الدين للمحاماة في مكة المكرمة"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[#E5E0D8] border-t border-[#E5E0D8] bg-[#FAF9F6]">
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-1.5 text-[#9A6B4C] mb-1">
                  <Star className="w-4 h-4 fill-[#9A6B4C] stroke-[#9A6B4C]" aria-hidden="true" />
                  <span className="font-display text-2xl font-bold text-[#1B3022] tabular-nums leading-none">
                    {siteConfig.rating.score} / {siteConfig.rating.outOf}
                  </span>
                </div>
                <p className="text-[12px] text-[#5A564E] tabular-nums">
                  {siteConfig.rating.reviewCount} تقييماً في {siteConfig.rating.source}
                </p>
              </div>
              <div className="p-5 sm:p-6 flex flex-col justify-between">
                <p className="font-display text-[20px] font-bold text-[#1B3022] leading-tight">
                  {siteConfig.district}، مكة
                </p>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-[#9A6B4C] hover:text-[#1B3022] transition-colors inline-flex items-center gap-1 mt-1"
                >
                  <span>{siteConfig.address.plusCode}</span>
                  <ArrowUpLeft className="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Hairline Trust & Metrics Strip */}
      <section className="border-y border-[#E5E0D8] bg-[#F3F0EA]/60">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E5E0D8]">
            {siteConfig.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 sm:py-8 ${
                  idx > 0 ? 'lg:pr-8' : ''
                } ${idx < siteConfig.metrics.length - 1 ? 'lg:pl-8' : ''} ${
                  idx % 2 === 1 ? 'sm:pr-8 sm:border-r sm:border-[#E5E0D8] lg:border-r-0' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-[#E5E0D8] lg:border-t-0' : ''}`}
              >
                <p className="text-[12px] text-[#5A564E] mb-2">{metric.label}</p>
                <p className="font-display text-[26px] sm:text-[28px] font-bold text-[#1B3022] leading-tight tabular-nums">
                  {metric.value}
                </p>
                <p className="text-[13px] text-[#5A564E] mt-1.5">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Accordion List: Practice Areas */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#E5E0D8]">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[13px] font-medium text-[#9A6B4C]">التخصصات والمرافعات</p>
              <h2 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022] leading-[1.3]">
                مجالات العمل القانوني والاستشاري
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-[14px] text-[#5A564E] lg:text-left leading-relaxed max-w-md">
                قائمة قابلة للتحديث من ملف الإعدادات المركزي (بانتظار الاعتماد النهائي للتفاصيل الفرعية من المكتب).
              </p>
              <Link
                to="/practice-areas"
                className="editorial-link text-[14px] font-medium text-[#1B3022] hover:text-[#9A6B4C]"
              >
                <span>عرض دليل التخصصات الكامل</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
          {siteConfig.practiceAreas.map((area) => {
            const isOpen = expandedSlug === area.slug;
            const waHref = buildWhatsAppUrl(
              `السلام عليكم مجموعة رحيم الدين للمحاماة، أرغب في حجز استشارة قانونية في مجال: ${area.title}.`
            );

            return (
              <div key={area.slug} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleArea(area.slug)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-right group cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                    <span className="font-display text-lg sm:text-xl text-[#9A6B4C] tabular-nums shrink-0">
                      {area.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#1C1C1C] group-hover:text-[#1B3022] transition-colors leading-snug">
                        {area.title}
                      </h3>
                      {!isOpen && (
                        <p className="text-[14px] text-[#5A564E] mt-1.5 line-clamp-1 hidden sm:block">
                          {area.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 shrink-0 border flex items-center justify-center transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#1B3022] bg-[#1B3022] text-[#FAF9F6]'
                        : 'border-[#E5E0D8] text-[#1B3022] group-hover:border-[#1B3022]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.5]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.5]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8 sm:pb-10 pr-9 sm:pr-14 lg:pr-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-7 space-y-4">
                        <p className="text-[15px] text-[#1C1C1C] leading-[1.85]">
                          {area.overview}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 pt-3">
                          <Link
                            to={`/practice-areas/${area.slug}`}
                            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1B3022] border-b border-[#1B3022] pb-0.5 hover:text-[#9A6B4C] hover:border-[#9A6B4C] transition-colors"
                          >
                            <span>تفاصيل التخصص والمستندات المطلوبة</span>
                            <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                          </Link>

                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#9A6B4C] hover:text-[#1B3022] transition-colors"
                          >
                            <span>استشارة واتساب حول هذا التخصص</span>
                            <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      <div className="lg:col-span-5 lg:border-r lg:border-[#E5E0D8] lg:pr-8 space-y-2.5">
                        <p className="text-[12px] font-semibold text-[#5A564E] mb-3">
                          نطاق العمل الأبرز
                        </p>
                        <ul className="space-y-2 text-[14px] text-[#5A564E]">
                          {area.scope.slice(0, 3).map((item) => (
                            <li key={item} className="leading-relaxed">
                              — {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Architectural 3-Stage Methodology */}
      <section className="bg-[#F3F0EA] border-y border-[#E5E0D8]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-[13px] font-medium text-[#9A6B4C]">منهجية العمل</p>
                <h2 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022] leading-[1.3]">
                  كيف ندرس ملفك القانوني بثبات ووضوح؟
                </h2>
                <p className="text-[15px] text-[#5A564E] leading-[1.85]">
                  نتبنّى مساراً منضبطاً يبدأ بتشخيص دقيق للمعطيات وينتهي بتمثيل مسؤول، حتى يعرف الموكّل موقعه النظامي والخطوة التالية في كل مرحلة.
                </p>
              </div>

              <div className="border border-[#E5E0D8] overflow-hidden aspect-[4/3]">
                <SafeImage
                  src={IMAGES.consultationRoom}
                  alt="غرفة اجتماعات واستشارات قانونية في مكة المكرمة"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] lg:border-t-0 lg:border-b-0">
              {siteConfig.methodology.map((stage, idx) => (
                <Reveal key={stage.index} delayMs={idx * 90}>
                  <div className="py-8 lg:py-10 first:lg:pt-2 last:lg:pb-2 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline">
                    <div className="sm:col-span-2">
                      <span className="font-display text-4xl sm:text-5xl text-[#9A6B4C] leading-none tabular-nums">
                        {stage.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10 space-y-2.5">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#1B3022]">
                          {stage.title}
                        </h3>
                        <span className="text-[13px] text-[#5A564E]">· {stage.subtitle}</span>
                      </div>
                      <p className="text-[15px] text-[#5A564E] leading-[1.85] max-w-2xl">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Editorial Testimonials (Wide Pull-Quote Format) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E5E0D8]">
            <div className="space-y-3">
              <p className="text-[13px] font-medium text-[#9A6B4C]">ثقة الموكلين</p>
              <h2 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022]">
                انطباعات العملاء — تقييم {siteConfig.rating.score} من {siteConfig.rating.outOf}
              </h2>
            </div>
            <p className="text-[14px] text-[#5A564E] max-w-sm leading-relaxed tabular-nums">
              استناداً إلى {siteConfig.rating.reviewCount} تقييماً في {siteConfig.rating.source}. النصوص أدناه نماذج تحريرية قابلة للمزامنة الحرفية من ملف الإعدادات.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[#E5E0D8]">
          {siteConfig.testimonials.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <figure className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                <div className="lg:col-span-3 space-y-1 text-[13px] text-[#5A564E]">
                  <div className="flex items-center gap-1 text-[#9A6B4C] mb-1.5" aria-label={`تقييم ${item.rating} من 5`}>
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#9A6B4C] stroke-[#9A6B4C]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-medium text-[#1C1C1C]">{item.author}</p>
                  <p>{item.context}</p>
                </div>
                <blockquote className="lg:col-span-9 font-display text-2xl sm:text-[27px] lg:text-[30px] text-[#1C1C1C] leading-[1.6]">
                  «{item.quote}»
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Featured Legal Reading Preview */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pb-20 lg:pb-24">
        <div className="border-t border-[#E5E0D8] pt-16 lg:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#9A6B4C]">القراءات القانونية</p>
              <h2 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022]">
                من المجلة القانونية
              </h2>
            </div>
            <Link
              to="/insights"
              className="editorial-link text-[14px] font-medium text-[#1B3022] hover:text-[#9A6B4C]"
            >
              <span>تصفّح كافة المقالات</span>
              <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.insights.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group flex flex-col border border-[#E5E0D8] bg-[#FAF9F6] hover:border-[#9A6B4C] transition-colors duration-200"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F3F0EA] border-b border-[#E5E0D8]">
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-[12px] text-[#5A564E] flex items-center gap-2">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#1B3022] group-hover:text-[#9A6B4C] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-[14px] text-[#5A564E] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="text-[13px] font-medium text-[#1B3022] inline-flex items-center gap-1.5 pt-2">
                    <span>اقرأ المقال</span>
                    <ArrowUpLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Calm Dark Forest Closing Band */}
      <section className="bg-[#1B3022] text-[#FAF9F6]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-[13px] text-[#D8C7B6]">حجز استشارة قانونية</p>
              <h2 className="editorial-headline text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.3]">
                ابدأ بخطوة نظامية واضحة — حضورياً في حي الزاهر أو عن بُعد
              </h2>
              <p className="text-[15px] text-[#FAF9F6]/80 max-w-2xl leading-relaxed">
                حدّد التخصص والوقت المناسب ضمن ساعات العمل الرسمية، وسيتولى فريقنا مراجعة طلبك وتأكيد الموعد عبر واتساب.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium bg-[#FAF9F6] text-[#1B3022] hover:bg-[#F3F0EA] transition-colors whitespace-nowrap"
              >
                <span>نموذج حجز الاستشارة</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </Link>
              <Link
                to="/مشاورات"
                className="inline-flex items-center justify-center px-6 py-3.5 text-[14px] font-medium border border-[#FAF9F6]/35 text-[#FAF9F6] hover:border-[#FAF9F6] transition-colors whitespace-nowrap"
              >
                طلب تسعير ملف
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
