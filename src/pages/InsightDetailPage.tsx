import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpLeft } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = siteConfig.insights.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-24 text-center space-y-5">
        <h1 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022]">
          لم يتم العثور على المقال المطلوب
        </h1>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B3022] text-[#FAF9F6] text-[14px] font-medium"
        >
          <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          <span>العودة إلى المقالات</span>
        </Link>
      </div>
    );
  }

  const related = siteConfig.insights.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="mb-8 text-[13px] text-[#5A564E] flex flex-wrap items-center gap-2">
        <Link to="/" className="hover:text-[#1B3022] transition-colors">
          الرئيسية
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/insights" className="hover:text-[#1B3022] transition-colors">
          المقالات
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1C1C]">{article.category}</span>
      </nav>

      {/* Editorial Article Header */}
      <header className="max-w-4xl space-y-5 pb-10 border-b border-[#E5E0D8]">
        <p className="text-[13px] text-[#9A6B4C] flex flex-wrap items-center gap-2 font-medium">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#5A564E]">{article.date}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#5A564E]">{article.readTime}</span>
        </p>

        <h1 className="editorial-headline text-3xl sm:text-5xl font-bold text-[#1B3022] leading-[1.3]">
          {article.title}
        </h1>

        <p className="text-[18px] text-[#5A564E] leading-[1.8]">
          {article.subtitle}
        </p>

        <p className="text-[13px] text-[#5A564E] pt-1">
          بقلم: <span className="text-[#1C1C1C] font-medium">{article.author}</span>
        </p>
      </header>

      {/* Hero Photograph with Figure Caption */}
      <figure className="my-10">
        <div className="border border-[#E5E0D8] overflow-hidden bg-[#F3F0EA] max-h-[540px]">
          <SafeImage
            src={article.image}
            alt={article.imageAlt}
            loading="eager"
            className="w-full h-full max-h-[540px] object-cover"
          />
        </div>
        <figcaption className="text-[13px] text-[#5A564E] font-display italic mt-3">
          {article.figureCaption}
        </figcaption>
      </figure>

      {/* 70 / 30 Asymmetric Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-6 border-b border-[#E5E0D8] pb-16">
        <div className="lg:col-span-8 max-w-2xl space-y-10">
          <p className="text-[17px] text-[#1C1C1C] leading-[1.95] font-medium">
            {article.excerpt}
          </p>

          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#1B3022] leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[16px] text-[#1C1C1C]/90 leading-[1.95]">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {/* Footnotes */}
          <footer className="pt-8 border-t border-[#E5E0D8] space-y-2 text-[13px] text-[#5A564E]">
            {article.footnotes.map((note, idx) => (
              <p key={idx} className="leading-relaxed">
                [{idx + 1}] {note}
              </p>
            ))}
          </footer>
        </div>

        {/* Margin Rail */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="border border-[#E5E0D8] bg-[#F3F0EA] p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#1B3022]">
                أبرز الخلاصات العملية
              </h2>
              <ul className="space-y-3 text-[14px] text-[#1C1C1C] leading-relaxed">
                {article.keyTakeaways.map((point) => (
                  <li key={point}>— {point}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[#E5E0D8] p-6 space-y-4 bg-[#FAF9F6]">
              <h3 className="font-display text-xl font-bold text-[#1B3022]">
                هل لديك استفسار حول هذا الموضوع؟
              </h3>
              <p className="text-[13px] text-[#5A564E] leading-relaxed">
                يمكنك مناقشة حالتك الخاصة مع فريقنا القانوني بسرية تامة.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `السلام عليكم مجموعة رحيم الدين للمحاماة، قرأت مقال "${article.title}" وأرغب في حجز استشارة ذات صلة.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors"
              >
                <span>تواصل عبر واتساب</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Articles */}
      <section className="pt-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
            قراءات أخرى ذات صلة
          </h2>
          <Link to="/insights" className="text-[13px] text-[#9A6B4C] hover:text-[#1B3022]">
            جميع المقالات
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={`/insights/${item.slug}`}
              className="border border-[#E5E0D8] p-7 bg-[#FAF9F6] hover:border-[#9A6B4C] transition-colors space-y-2.5"
            >
              <p className="text-[12px] text-[#5A564E]">
                {item.category} · {item.date} · {item.readTime}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#1B3022]">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#5A564E] line-clamp-2 leading-relaxed">
                {item.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
