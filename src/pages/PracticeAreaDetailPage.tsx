import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpLeft, CheckSquare } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';

export function PracticeAreaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = siteConfig.practiceAreas.find((p) => p.slug === slug);

  if (!area) {
    return (
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-24 text-center space-y-6">
        <h1 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022]">
          لم يتم العثور على هذا التخصص
        </h1>
        <p className="text-[15px] text-[#5A564E]">
          ربما تم تحديث الرابط أو نقله ضمن دليل التخصصات.
        </p>
        <Link
          to="/practice-areas"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B3022] text-[#FAF9F6] text-[14px] font-medium"
        >
          <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          <span>العودة إلى التخصصات</span>
        </Link>
      </div>
    );
  }

  const whatsappDirectUrl = buildWhatsAppUrl(
    `السلام عليكم مجموعة رحيم الدين للمحاماة، أرغب في حجز استشارة قانونية في تخصص: ${area.title}.`
  );

  const otherAreas = siteConfig.practiceAreas.filter((p) => p.slug !== area.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="mb-8 text-[13px] text-[#5A564E] flex flex-wrap items-center gap-2">
        <Link to="/" className="hover:text-[#1B3022] transition-colors">
          الرئيسية
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/practice-areas" className="hover:text-[#1B3022] transition-colors">
          التخصصات
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1C1C]">{area.shortTitle}</span>
      </nav>

      {/* Split Editorial Intro */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-14 border-b border-[#E5E0D8]">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-[13px] text-[#9A6B4C] flex flex-wrap items-center gap-2">
              <span className="font-semibold tabular-nums">{area.index}</span>
              <span aria-hidden="true">·</span>
              <span>{area.category}</span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.city}</span>
            </p>
            <h1 className="editorial-headline text-3xl sm:text-5xl font-bold text-[#1B3022] leading-[1.28]">
              {area.title}
            </h1>
            <p className="text-[16px] sm:text-[17px] text-[#5A564E] leading-[1.9] max-w-2xl">
              {area.overview}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors"
            >
              <span>احجز استشارة حول {area.shortTitle}</span>
              <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </a>
            <Link
              to={`/book?area=${encodeURIComponent(area.slug)}`}
              className="inline-flex items-center justify-center px-6 py-3.5 text-[14px] font-medium text-[#1B3022] border border-[#1B3022]/30 hover:border-[#1B3022] hover:bg-[#F3F0EA] transition-colors"
            >
              تجهيز نموذج الحجز الكامل
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#E5E0D8] overflow-hidden bg-[#F3F0EA] min-h-[260px]">
          <SafeImage
            src={area.image}
            alt={area.imageAlt}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Main Content + Documents Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-16 lg:py-20 border-b border-[#E5E0D8]">
        <div className="lg:col-span-7 space-y-14">
          {/* Scope of Work */}
          <section className="space-y-5">
            <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
              نطاق العمل والخدمات المشمولة
            </h2>
            <ul className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              {area.scope.map((item, idx) => (
                <li key={item} className="py-4 flex items-baseline gap-4 text-[15px] text-[#1C1C1C]">
                  <span className="text-[13px] text-[#9A6B4C] font-semibold tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Steps */}
          <section className="space-y-5">
            <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
              خطوات سير العمل
            </h2>
            <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              {area.process.map((stepItem, idx) => (
                <div key={stepItem.step} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <span className="sm:col-span-2 text-[13px] text-[#9A6B4C] font-semibold">
                    المرحلة 0{idx + 1}
                  </span>
                  <div className="sm:col-span-10 space-y-1">
                    <h3 className="font-display text-xl font-bold text-[#1C1C1C]">
                      {stepItem.step}
                    </h3>
                    <p className="text-[15px] text-[#5A564E] leading-relaxed">
                      {stepItem.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Editorial Sidebar: Initial Required Documents */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 border border-[#E5E0D8] bg-[#F3F0EA] p-7 sm:p-8 space-y-6">
            <div className="space-y-2 pb-5 border-b border-[#E5E0D8]">
              <h2 className="editorial-headline text-2xl font-bold text-[#1B3022]">
                المستندات المطلوبة مبدئياً
              </h2>
              <p className="text-[13px] text-[#5A564E] leading-relaxed">
                تجهيز ما يتوفر لديك من هذه الوثائق يساعد على تقديم تقييم أولي أدق خلال الجلسة.
              </p>
            </div>

            <ul className="space-y-3.5 text-[14px] text-[#1C1C1C]">
              {area.requiredDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-3">
                  <CheckSquare
                    className="w-4 h-4 text-[#9A6B4C] stroke-[1.5] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{doc}</span>
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-[#E5E0D8] space-y-3">
              <p className="text-[12px] text-[#5A564E] leading-relaxed">
                لا يُشترط إرسال النسخ الأصلية عبر واتساب؛ يكفي تقديم ملخص مختصر أو صور مبدئية بعد تأكيد الموعد.
              </p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors"
              >
                <span>تمرير الطلب إلى واتساب</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Practice Areas */}
      <section className="pt-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
            تخصصات أخرى قد تهمّك
          </h2>
          <Link to="/practice-areas" className="text-[13px] text-[#9A6B4C] hover:text-[#1B3022] transition-colors">
            عرض الكل
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherAreas.map((item) => (
            <Link
              key={item.slug}
              to={`/practice-areas/${item.slug}`}
              className="border border-[#E5E0D8] p-6 bg-[#FAF9F6] hover:border-[#9A6B4C] transition-colors space-y-2.5"
            >
              <span className="text-[12px] text-[#9A6B4C] font-semibold tabular-nums">
                {item.index} · {item.category}
              </span>
              <h3 className="font-display text-xl font-bold text-[#1B3022]">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#5A564E] line-clamp-2 leading-relaxed">
                {item.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
