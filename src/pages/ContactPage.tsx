import { useState, type FormEvent } from 'react';
import { ArrowUpLeft, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, getOfficeOpenStatus, siteConfig } from '../config/siteConfig';

export function ContactPage() {
  const status = getOfficeOpenStatus();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [readyUrl, setReadyUrl] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('يرجى إدخال الاسم.');
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(05\d{8}|\+?9665\d{8})$/.test(cleanPhone)) {
      setError('يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX).');
      return;
    }
    if (message.trim().length < 10) {
      setError('يرجى كتابة رسالة مختصرة لا تقل عن 10 أحرف.');
      return;
    }

    const compiled = [
      'رسالة من صفحة تواصل معنا — مجموعة رحيم الدين للمحاماة',
      `الاسم: ${name.trim()}`,
      `الجوال: ${cleanPhone}`,
      `الموضوع: ${subject.trim() || 'استفسار عام'}`,
      `الرسالة: ${message.trim()}`,
    ].join('\n');

    setReadyUrl(buildWhatsAppUrl(compiled));
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Page Header */}
      <header className="pb-12 border-b border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-[13px] font-medium text-[#9A6B4C]">تواصل معنا والموقع</p>
          <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022] leading-[1.25]">
            مقر المجموعة في مكة المكرمة — حي الزاهر
          </h1>
          <p className="text-[16px] text-[#5A564E] max-w-2xl leading-[1.85]">
            نرحّب باستفساراتكم وحجز المواعيد الحضورية أو عن بُعد عبر الاتصال المباشر أو واتساب خلال أوقات العمل الرسمية.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-left">
          <a
            href={siteConfig.contact.primaryPhoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors"
          >
            <Phone className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            <span>اتصال مباشر: </span>
            <span dir="ltr" className="tabular-nums">
              {siteConfig.contact.primaryPhoneDisplay}
            </span>
          </a>
        </div>
      </header>

      {/* Top Info + Working Hours Table */}
      <section className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 border-b border-[#E5E0D8]">
        {/* Address & Live Status */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2.5">
            <p className="text-[12px] text-[#5A564E]">العنوان الوطني / الرمز الإضافي</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#1B3022] leading-snug">
              {siteConfig.address.short}
            </p>
            <p className="text-[14px] text-[#5A564E]">
              {siteConfig.address.streetNote}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px]">
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#9A6B4C] hover:text-[#1B3022] transition-colors"
              >
                <MapPin className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                <span>فتح الاتجاهات في خرائط Google</span>
                <ArrowUpLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="text-[12px] text-[#5A564E]">الهاتف وواتساب الأساسي</p>
              <a
                href={siteConfig.contact.primaryPhoneHref}
                dir="ltr"
                className="inline-block font-display text-2xl font-bold text-[#1B3022] hover:text-[#9A6B4C] transition-colors tabular-nums"
              >
                {siteConfig.contact.primaryPhoneDisplay}
              </a>
              <p className="text-[12px] text-[#5A564E]">متاح للاتصال والمراسلة عبر واتساب</p>
            </div>

            <div className="space-y-1">
              <p className="text-[12px] text-[#5A564E]">حالة الدوام الآن (بتوقيت مكة)</p>
              <p className="text-[15px] font-semibold text-[#1B3022]">{status.label}</p>
              <p className="text-[12px] text-[#5A564E] leading-relaxed">{status.nextHint}</p>
            </div>
          </div>
        </div>

        {/* Weekly Working Hours Table */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-[#1B3022] mb-5">
            جدول ساعات العمل الأسبوعي
          </h2>
          <div className="border-y border-[#E5E0D8] divide-y divide-[#E5E0D8]">
            {siteConfig.hours.schedule.map((row) => (
              <div
                key={row.day}
                className="py-3.5 flex items-center justify-between text-[14px]"
              >
                <span className="font-medium text-[#1C1C1C]">{row.day}</span>
                <span
                  className={`tabular-nums ${
                    row.isOpen ? 'text-[#1B3022] font-medium' : 'text-[#5A564E]'
                  }`}
                >
                  {row.hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map + Quick Message Form */}
      <section className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Map Embed */}
        <div className="lg:col-span-7 flex flex-col border border-[#E5E0D8] bg-[#F3F0EA]">
          <div className="flex-1 min-h-[360px] lg:min-h-[440px] relative">
            <iframe
              title="موقع مجموعة رحيم الدين للمحاماة في حي الزاهر بمكة المكرمة"
              src={siteConfig.address.embedUrl}
              className="w-full h-full min-h-[360px] lg:min-h-[440px] border-0 grayscale-[20%] contrast-[0.98]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="px-5 py-4 border-t border-[#E5E0D8] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#5A564E]">
            <span>{siteConfig.address.short}</span>
            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B3022] font-medium hover:text-[#9A6B4C] inline-flex items-center gap-1"
            >
              <span>تكبير في خرائط Google</span>
              <ArrowUpLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick Message Form */}
        <div className="lg:col-span-5 border border-[#E5E0D8] bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between">
          {readyUrl ? (
            <div className="space-y-5 my-auto">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#9A6B4C] stroke-[1.5] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl font-bold text-[#1B3022]">
                    الرسالة جاهزة للإرسال
                  </h2>
                  <p className="text-[14px] text-[#5A564E] leading-relaxed">
                    اضغط أدناه لفتح واتساب المكتب وإرسال رسالتك فوراً.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors"
                >
                  <span>إرسال عبر واتساب</span>
                  <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setReadyUrl('')}
                  className="px-4 py-3 text-[13px] font-medium border border-[#E5E0D8] text-[#5A564E] hover:border-[#1B3022] cursor-pointer"
                >
                  تعديل الرسالة
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1.5 pb-4 border-b border-[#E5E0D8]">
                <h2 className="font-display text-2xl font-bold text-[#1B3022]">
                  أرسل رسالة سريعة
                </h2>
                <p className="text-[13px] text-[#5A564E]">
                  تُحوَّل الرسالة مباشرة إلى واتساب المجموعة دون حفظها على خوادم خارجية.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#1C1C1C]">
                  الاسم
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-phone" className="block text-[13px] font-medium text-[#1C1C1C]">
                  رقم الجوال
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XXXXXXXX"
                  className="w-full px-4 py-2.5 text-[14px] text-right bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="block text-[13px] font-medium text-[#1C1C1C]">
                  الموضوع (اختياري)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="مثال: استفسار عن موعد أو متابعة ملف"
                  className="w-full px-4 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#1C1C1C]">
                  نص الرسالة
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-[#8B2E1E] bg-[#F8ECE9] border border-[#E5C5BE] px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors cursor-pointer"
              >
                <span>إرسال الرسالة عبر واتساب</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
