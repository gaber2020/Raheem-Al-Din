import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, Search, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';

export function InsightsPage() {
  const categories = useMemo(
    () => ['الكل', ...Array.from(new Set(siteConfig.insights.map((a) => a.category)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return siteConfig.insights.filter((article) => {
      const matchesCat =
        selectedCategory === 'الكل' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showEditorialTiers = selectedCategory === 'الكل' && !searchQuery.trim() && filtered.length >= 2;
  const leadStory = showEditorialTiers ? filtered[0] : null;
  const secondaryStories = showEditorialTiers ? filtered.slice(1) : filtered;

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Masthead */}
      <header className="pb-10 border-b border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-3">
          <p className="text-[13px] font-medium text-[#9A6B4C]">
            المجلة القانونية · قراءات ومقالات
          </p>
          <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022]">
            المدونة والقراءات القانونية
          </h1>
          <p className="text-[16px] text-[#5A564E] max-w-2xl leading-[1.85]">
            مقالات تحريرية مبسطة حول الإجراءات القضائية، العقود التجارية، الأوقاف والتركات — مهيّأة للربط المباشر بملف JSON خارجي أو نظام إدارة محتوى.
          </p>
        </div>

        {/* Instant Search */}
        <div className="lg:col-span-4">
          <label htmlFor="insights-search" className="sr-only">
            البحث في المقالات القانونية
          </label>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#5A564E] stroke-[1.5] absolute right-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="insights-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في العناوين أو المواضيع..."
              className="w-full pr-11 pl-10 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-3 text-[#5A564E] hover:text-[#1B3022] p-1 cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="تصنيفات المقالات"
        className="flex flex-wrap items-center gap-2 py-6 border-b border-[#E5E0D8]"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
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

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <p className="font-display text-2xl font-bold text-[#1B3022]">
            لا توجد مقالات مطابقة للبحث الحالي
          </p>
          <p className="text-[14px] text-[#5A564E]">
            جرّب استخدام كلمات مفتاحية أخرى أو إعادة تعيين التصنيف.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('الكل');
              setSearchQuery('');
            }}
            className="px-6 py-2.5 text-[14px] font-medium border border-[#1B3022] text-[#1B3022] hover:bg-[#1B3022] hover:text-[#FAF9F6] transition-colors cursor-pointer"
          >
            عرض جميع المقالات
          </button>
        </div>
      ) : (
        <div className="pt-12 space-y-14">
          {/* Tier 1: Lead Editorial Feature */}
          {leadStory && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[#E5E0D8] items-stretch">
              <div className="lg:col-span-7 overflow-hidden border border-[#E5E0D8] bg-[#F3F0EA] min-h-[280px]">
                <Link to={`/insights/${leadStory.slug}`} className="block w-full h-full group">
                  <SafeImage
                    src={leadStory.image}
                    alt={leadStory.imageAlt}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-6">
                <div className="space-y-4">
                  <p className="text-[12px] text-[#9A6B4C] flex flex-wrap items-center gap-2 font-medium">
                    <span>مقال مختار</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5A564E]">{leadStory.date}</span>
                  </p>
                  <h2 className="editorial-headline text-3xl sm:text-[36px] font-bold text-[#1B3022] leading-[1.3]">
                    <Link
                      to={`/insights/${leadStory.slug}`}
                      className="hover:text-[#9A6B4C] transition-colors"
                    >
                      {leadStory.title}
                    </Link>
                  </h2>
                  <p className="text-[15px] text-[#5A564E] leading-[1.85]">
                    {leadStory.excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E5E0D8] flex items-center justify-between text-[13px]">
                  <span className="text-[#5A564E]">{leadStory.readTime}</span>
                  <Link
                    to={`/insights/${leadStory.slug}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1B3022] hover:text-[#9A6B4C] transition-colors"
                  >
                    <span>قراءة المقال كاملاً</span>
                    <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Tier 2: Secondary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {secondaryStories.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col border border-[#E5E0D8] bg-[#FAF9F6] hover:border-[#9A6B4C] transition-colors group"
              >
                <Link
                  to={`/insights/${article.slug}`}
                  className="aspect-[16/10] overflow-hidden border-b border-[#E5E0D8] bg-[#F3F0EA] block"
                >
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-2.5">
                    <p className="text-[12px] text-[#5A564E] flex flex-wrap items-center gap-2">
                      <span className="text-[#9A6B4C] font-medium">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#1B3022] leading-snug">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#9A6B4C] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-[14px] text-[#5A564E] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-[13px]">
                    <span className="text-[#5A564E]">{article.readTime}</span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-[#1B3022] hover:text-[#9A6B4C] transition-colors"
                    >
                      <span>اقرأ المزيد</span>
                      <ArrowUpLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
