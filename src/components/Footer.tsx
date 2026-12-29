import { Link } from 'react-router-dom';
import { ArrowUpLeft } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F3F0EA] border-t border-[#E5E0D8] text-[#1C1C1C]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#E5E0D8]">
          {/* Firm Identity */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block font-display text-2xl sm:text-3xl font-bold text-[#1B3022]">
              {siteConfig.firmName}
            </Link>
            <p className="text-[15px] text-[#5A564E] max-w-md leading-relaxed">
              تمثيل قضائي واستشارات قانونية بمنهج تحريري رصين يحفظ حقوق الموكلين في مكة المكرمة ومختلف مناطق المملكة.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6 text-[14px]">
              <a
                href={siteConfig.contact.primaryPhoneHref}
                className="text-[#1B3022] font-medium hover:text-[#9A6B4C] transition-colors tabular-nums"
                dir="ltr"
              >
                {siteConfig.contact.primaryPhoneDisplay}
              </a>
              <span className="text-[#E5E0D8]" aria-hidden="true">|</span>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#9A6B4C] font-medium hover:text-[#1B3022] transition-colors"
              >
                <span>تواصل عبر واتساب</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#1B3022]">الصفحات</h2>
            <ul className="space-y-2.5 text-[14px] text-[#5A564E]">
              <li>
                <Link to="/" className="hover:text-[#1B3022] transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/practice-areas" className="hover:text-[#1B3022] transition-colors">
                  التخصصات والمرافعات
                </Link>
              </li>
              <li>
                <Link to="/فريق" className="hover:text-[#1B3022] transition-colors">
                  القيادة والفريق
                </Link>
              </li>
              <li>
                <Link to="/مشاورات" className="hover:text-[#1B3022] transition-colors">
                  الاستشارات والتسعير
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-[#1B3022] transition-colors">
                  القراءات القانونية
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Links */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#1B3022]">خدمات العملاء</h2>
            <ul className="space-y-2.5 text-[14px] text-[#5A564E]">
              <li>
                <Link to="/book" className="hover:text-[#1B3022] transition-colors">
                  حجز استشارة
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1B3022] transition-colors">
                  الموقع وساعات العمل
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#1B3022] transition-colors">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#1B3022] transition-colors">
                  شروط الاستخدام
                </Link>
              </li>
              <li>
                <Link to="/إخلاء المسؤولية" className="hover:text-[#1B3022] transition-colors">
                  إخلاء المسؤولية
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#1B3022]">المقر وساعات العمل</h2>
            <div className="space-y-2.5 text-[14px] text-[#5A564E] leading-relaxed">
              <p className="text-[#1C1C1C] font-medium">{siteConfig.address.short}</p>
              <p className="text-[13px]">{siteConfig.address.streetNote}</p>
              <p className="pt-1 tabular-nums">{siteConfig.hours.summary}</p>
              <p className="text-[13px]">{siteConfig.hours.closedDays}</p>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-2 text-[13px] font-medium text-[#9A6B4C] hover:text-[#1B3022] transition-colors"
              >
                <span>عرض الموقع على خرائط Google</span>
                <ArrowUpLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#5A564E]">
          <p>
            © {year} {siteConfig.firmName}. جميع الحقوق محفوظة.
          </p>
          <p>
            {siteConfig.city} · {siteConfig.district} · تقييم {siteConfig.rating.score}/{siteConfig.rating.outOf} ({siteConfig.rating.reviewCount} تقييماً)
          </p>
        </div>
      </div>
    </footer>
  );
}
