import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X, Calendar, FileText, MapPin, ArrowUpLeft } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const followUpHref = buildWhatsAppUrl(
    'السلام عليكم مجموعة رحيم الدين للمحاماة، أرغب في متابعة مستجدات ملف أو معاملة قائمة.'
  );

  return (
    <div ref={containerRef} className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-40">
      {/* Quick Menu */}
      {open && (
        <div
          role="dialog"
          aria-label="قائمة واتساب السريعة"
          className="mb-3 w-[272px] bg-[#FAF9F6] border border-[#E5E0D8] text-[#1C1C1C] transition-opacity duration-200"
        >
          <div className="px-4 py-3.5 border-b border-[#E5E0D8] bg-[#F3F0EA]">
            <p className="font-display text-[17px] font-bold text-[#1B3022]">
              تواصل سريع مع المكتب
            </p>
            <p className="text-[12px] text-[#5A564E] mt-0.5 tabular-nums">
              {siteConfig.hours.summary}
            </p>
          </div>

          <div className="divide-y divide-[#E5E0D8]">
            <Link
              to="/book"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 px-4 py-3.5 text-[14px] hover:bg-[#F3F0EA] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-[#1C1C1C] font-medium">
                <Calendar className="w-4 h-4 text-[#9A6B4C] stroke-[1.5]" aria-hidden="true" />
                <span>حجز استشارة</span>
              </span>
              <ArrowUpLeft className="w-4 h-4 text-[#5A564E] stroke-[1.5]" aria-hidden="true" />
            </Link>

            <a
              href={followUpHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 px-4 py-3.5 text-[14px] hover:bg-[#F3F0EA] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-[#1C1C1C] font-medium">
                <FileText className="w-4 h-4 text-[#9A6B4C] stroke-[1.5]" aria-hidden="true" />
                <span>متابعة ملف</span>
              </span>
              <ArrowUpLeft className="w-4 h-4 text-[#5A564E] stroke-[1.5]" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 px-4 py-3.5 text-[14px] hover:bg-[#F3F0EA] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-[#1C1C1C] font-medium">
                <MapPin className="w-4 h-4 text-[#9A6B4C] stroke-[1.5]" aria-hidden="true" />
                <span>موقع المكتب (الزاهر)</span>
              </span>
              <ArrowUpLeft className="w-4 h-4 text-[#5A564E] stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Quiet Circular Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'إغلاق قائمة واتساب' : 'فتح قائمة واتساب السريعة'}
        aria-expanded={open}
        className="w-13 h-13 rounded-full bg-[#1B3022] text-[#FAF9F6] border border-[#E5E0D8]/30 hover:bg-[#132319] transition-colors duration-200 flex items-center justify-center focus-visible:outline-[#9A6B4C]"
      >
        {open ? (
          <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
