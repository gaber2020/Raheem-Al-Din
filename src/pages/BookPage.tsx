import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpLeft, Check, Copy } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

const STEPS = [
  { id: 1, title: 'التخصص' },
  { id: 2, title: 'الطريقة' },
  { id: 3, title: 'الوقت المفضّل' },
  { id: 4, title: 'البيانات والتأكيد' },
];

const WORKING_DAY_OPTIONS = (() => {
  const days: { value: string; label: string; dayName: string }[] = [];
  const weekdayMap: Record<string, { index: number; ar: string }> = {
    Sun: { index: 0, ar: 'الأحد' },
    Mon: { index: 1, ar: 'الإثنين' },
    Tue: { index: 2, ar: 'الثلاثاء' },
    Wed: { index: 3, ar: 'الأربعاء' },
    Thu: { index: 4, ar: 'الخميس' },
    Fri: { index: 5, ar: 'الجمعة' },
    Sat: { index: 6, ar: 'السبت' },
  };
  const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: siteConfig.hours.timezone,
  });
  const dateFormatter = new Intl.DateTimeFormat('ar-SA-u-nu-latn', {
    day: 'numeric',
    month: 'long',
    timeZone: siteConfig.hours.timezone,
  });

  const cursor = new Date();
  let guard = 0;
  while (days.length < 8 && guard < 21) {
    const shortDay = weekdayFormatter.format(cursor);
    const info = weekdayMap[shortDay];
    if (info && info.index >= 0 && info.index <= 4) {
      const formatted = dateFormatter.format(cursor);
      const value = `${info.ar}، ${formatted}`;
      if (!days.some((d) => d.value === value)) {
        days.push({
          value,
          label: formatted,
          dayName: info.ar,
        });
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    guard += 1;
  }
  return days;
})();

export function BookPage() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('area');
  const matchedArea = siteConfig.practiceAreas.find((a) => a.slug === initialSlug);

  const [step, setStep] = useState(1);
  const [areaTitle, setAreaTitle] = useState(
    matchedArea ? matchedArea.title : siteConfig.practiceAreas[0].title
  );
  const [consultationMethod, setConsultationMethod] = useState(
    siteConfig.consultationOptions[0].title
  );
  const [preferredDay, setPreferredDay] = useState(WORKING_DAY_OPTIONS[0].value);
  const [preferredSlot, setPreferredSlot] = useState(siteConfig.hours.preferredTimeSlots[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [summary, setSummary] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const messageText = useMemo(() => {
    return [
      'السلام عليكم مجموعة رحيم الدين للمحاماة والاستشارات القانونية،',
      'أرغب في حجز استشارة قانونية وفق التفاصيل التالية:',
      `• التخصص: ${areaTitle}`,
      `• طريقة الاستشارة: ${consultationMethod}`,
      `• اليوم المفضّل: ${preferredDay}`,
      `• الفترة الزمنية: ${preferredSlot}`,
      `• الاسم: ${fullName.trim() || '—'}`,
      `• رقم الجوال: ${phone.trim() || '—'}`,
      `• ملخص مختصر: ${summary.trim() || '—'}`,
    ].join('\n');
  }, [areaTitle, consultationMethod, preferredDay, preferredSlot, fullName, phone, summary]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(messageText), [messageText]);

  const handleNext = () => {
    setError('');
    if (step < 4) {
      setStep((s) => s + 1);
      return;
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (cleanName.length < 3) {
      setError('يرجى إدخال الاسم الكامل (3 أحرف على الأقل).');
      return;
    }
    if (!/^(05\d{8}|\+?9665\d{8})$/.test(cleanPhone)) {
      setError('يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05.');
      return;
    }
    if (summary.trim().length < 10) {
      setError('يرجى كتابة ملخص موجز عن موضوع الاستشارة.');
      return;
    }
    if (!consent) {
      setError('يرجى الموافقة على إقرار سرية البيانات قبل المتابعة إلى واتساب.');
      return;
    }

    setConfirmed(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Header */}
      <header className="pb-10 border-b border-[#E5E0D8] space-y-3">
        <p className="text-[13px] font-medium text-[#9A6B4C]">نظام حجز الاستشارات</p>
        <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022]">
          حجز استشارة قانونية
        </h1>
        <p className="text-[15px] text-[#5A564E] max-w-2xl leading-relaxed tabular-nums">
          مواعيد الاستقبال: {siteConfig.hours.summary} ({siteConfig.hours.closedDays}). عند الإكمال يُولَّد ملخص منظم ويُحوَّل مباشرة إلى واتساب المجموعة.
        </p>
      </header>

      {/* Progress Stepper */}
      <nav aria-label="خطوات الحجز" className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E5E0D8]">
        {STEPS.map((s) => {
          const active = step === s.id;
          const completed = step > s.id || confirmed;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (!confirmed && s.id <= step) {
                  setError('');
                  setStep(s.id);
                }
              }}
              className={`py-4 px-2 sm:px-4 text-right border-b-2 transition-colors flex items-center gap-2.5 ${
                active
                  ? 'border-[#1B3022] text-[#1B3022]'
                  : completed
                  ? 'border-[#9A6B4C] text-[#1C1C1C] cursor-pointer'
                  : 'border-transparent text-[#5A564E]'
              }`}
            >
              <span className="font-display text-lg tabular-nums text-[#9A6B4C]">
                0{s.id}
              </span>
              <span className="text-[13px] sm:text-[14px] font-medium whitespace-nowrap">
                {s.title}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Main Split Grid */}
      <div className="pt-10 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Form Area */}
        <div className="lg:col-span-8">
          {confirmed ? (
            <div className="border border-[#E5E0D8] bg-[#FAF9F6] p-7 sm:p-10 space-y-6">
              <div className="space-y-2 pb-5 border-b border-[#E5E0D8]">
                <p className="text-[13px] text-[#9A6B4C] font-medium">جاهز للإرسال</p>
                <h2 className="editorial-headline text-3xl font-bold text-[#1B3022]">
                  تم إعداد ملخص حجز الاستشارة
                </h2>
                <p className="text-[14px] text-[#5A564E]">
                  اضغط على زر «إرسال عبر واتساب» لتحويل كافة التفاصيل تلقائياً إلى الرقم الرسمي للمكتب ({siteConfig.contact.primaryPhoneDisplay}).
                </p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-[14px] text-[#1C1C1C] bg-[#F3F0EA] border border-[#E5E0D8] p-5 leading-loose">
                {messageText}
              </pre>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors"
                >
                  <span>إرسال عبر واتساب الآن</span>
                  <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-medium border border-[#E5E0D8] text-[#1B3022] hover:border-[#1B3022] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                      <span>تم نسخ الملخص</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                      <span>نسخ الملخص</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="px-4 py-3.5 text-[13px] font-medium text-[#5A564E] hover:text-[#1B3022] cursor-pointer"
                >
                  تعديل البيانات
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Step 1: Practice Area */}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
                    اختر التخصص المرتبط باستشارتك
                  </h2>
                  <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
                    {[
                      ...siteConfig.practiceAreas.map((p) => ({
                        title: p.title,
                        summary: p.summary,
                        index: p.index,
                      })),
                      {
                        title: 'استشارة قانونية عامة / أخرى',
                        summary: 'إذا لم تكن متأكداً من التصنيف الدقيق لموضوعك.',
                        index: '07',
                      },
                    ].map((opt) => {
                      const selected = areaTitle === opt.title;
                      return (
                        <button
                          key={opt.title}
                          type="button"
                          onClick={() => setAreaTitle(opt.title)}
                          className={`w-full py-5 px-4 flex items-start justify-between gap-4 text-right transition-colors cursor-pointer ${
                            selected ? 'bg-[#F3F0EA]' : 'hover:bg-[#F3F0EA]/60'
                          }`}
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-display text-lg text-[#9A6B4C] tabular-nums shrink-0">
                              {opt.index}
                            </span>
                            <div>
                              <p className="font-display text-xl font-bold text-[#1B3022]">
                                {opt.title}
                              </p>
                              <p className="text-[13px] text-[#5A564E] mt-1">{opt.summary}</p>
                            </div>
                          </div>
                          <span
                            className={`w-5 h-5 mt-1 shrink-0 border flex items-center justify-center ${
                              selected
                                ? 'bg-[#1B3022] border-[#1B3022] text-[#FAF9F6]'
                                : 'border-[#CFC8BC]'
                            }`}
                            aria-hidden="true"
                          >
                            {selected && <Check className="w-3.5 h-3.5 stroke-[2]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Consultation Method */}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
                    اختر طريقة الاستشارة المفضّلة
                  </h2>
                  <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
                    {siteConfig.consultationOptions.map((opt) => {
                      const selected = consultationMethod === opt.title;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setConsultationMethod(opt.title)}
                          className={`w-full py-6 px-4 flex items-start justify-between gap-4 text-right transition-colors cursor-pointer ${
                            selected ? 'bg-[#F3F0EA]' : 'hover:bg-[#F3F0EA]/60'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <p className="text-[12px] text-[#9A6B4C] font-medium">
                              {opt.index} · {opt.format}
                            </p>
                            <p className="font-display text-2xl font-bold text-[#1B3022]">
                              {opt.title}
                            </p>
                            <p className="text-[14px] text-[#5A564E] leading-relaxed">
                              {opt.idealFor}
                            </p>
                          </div>
                          <span
                            className={`w-5 h-5 mt-1 shrink-0 border flex items-center justify-center ${
                              selected
                                ? 'bg-[#1B3022] border-[#1B3022] text-[#FAF9F6]'
                                : 'border-[#CFC8BC]'
                            }`}
                            aria-hidden="true"
                          >
                            {selected && <Check className="w-3.5 h-3.5 stroke-[2]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Preferred Day & Time Slot */}
              {step === 3 && (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
                      اختر اليوم والوقت المفضّل
                    </h2>
                    <p className="text-[14px] text-[#5A564E] tabular-nums">
                      الأوقات المتاحة محصورة ضمن ساعات العمل الرسمية: {siteConfig.hours.summary} ({siteConfig.hours.closedDays}).
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[13px] font-medium text-[#1C1C1C]">أيام العمل القادمة</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {WORKING_DAY_OPTIONS.map((d) => {
                        const selected = preferredDay === d.value;
                        return (
                          <button
                            key={d.value}
                            type="button"
                            onClick={() => setPreferredDay(d.value)}
                            className={`p-3.5 text-right border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1B3022] text-[#FAF9F6] border-[#1B3022]'
                                : 'bg-[#FAF9F6] text-[#1C1C1C] border-[#E5E0D8] hover:border-[#1B3022]'
                            }`}
                          >
                            <p className="text-[14px] font-semibold">{d.dayName}</p>
                            <p
                              className={`text-[12px] mt-0.5 tabular-nums ${
                                selected ? 'text-[#FAF9F6]/80' : 'text-[#5A564E]'
                              }`}
                            >
                              {d.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[13px] font-medium text-[#1C1C1C]">الفترة الزمنية المفضّلة</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {siteConfig.hours.preferredTimeSlots.map((slot) => {
                        const selected = preferredSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPreferredSlot(slot)}
                            className={`py-3 px-4 text-[13px] font-medium border transition-colors tabular-nums cursor-pointer ${
                              selected
                                ? 'bg-[#1B3022] text-[#FAF9F6] border-[#1B3022]'
                                : 'bg-[#FAF9F6] text-[#1C1C1C] border-[#E5E0D8] hover:border-[#1B3022]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Details & Confidentiality */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
                      بيانات التواصل وملخص الطلب
                    </h2>
                    <p className="text-[14px] text-[#5A564E]">
                      يُرجى إدخال بيانات صحيحة لتمكين الفريق من تأكيد الموعد عبر واتساب.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="book-name" className="block text-[13px] font-medium text-[#1C1C1C]">
                        الاسم الكامل
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="الاسم الثلاثي أو اسم المنشأة"
                        className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="book-phone" className="block text-[13px] font-medium text-[#1C1C1C]">
                        رقم الجوال
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XXXXXXXX"
                        className="w-full px-4 py-3 text-[14px] text-right bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="book-summary" className="block text-[13px] font-medium text-[#1C1C1C]">
                      ملخص مختصر لموضوع الاستشارة
                    </label>
                    <textarea
                      id="book-summary"
                      rows={4}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="اشرح الموضوع بإيجاز ووضوح..."
                      className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-[13px] text-[#5A564E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 accent-[#1B3022] w-4 h-4 shrink-0"
                    />
                    <span className="leading-relaxed">
                      أقرّ بسرية المعلومات المتبادلة، وأعلم أن تعبئة هذا النموذج لا تُنشئ علاقة وكالة رسمية إلا بعد الموافقة الخطية من المكتب، وأوافق على{' '}
                      <Link to="/privacy" className="underline text-[#1B3022]">
                        سياسة الخصوصية
                      </Link>
                      .
                    </span>
                  </label>
                </div>
              )}

              {error && (
                <p role="alert" className="text-[13px] text-[#8B2E1E] bg-[#F8ECE9] border border-[#E5C5BE] px-4 py-3">
                  {error}
                </p>
              )}

              {/* Navigation Actions */}
              <div className="pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep((s) => Math.max(1, s - 1));
                  }}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium border border-[#E5E0D8] text-[#1C1C1C] disabled:opacity-40 hover:border-[#1B3022] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  <span>السابق</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors cursor-pointer"
                >
                  <span>{step === 4 ? 'توليد ملخص الحجز' : 'متابعة'}</span>
                  <ArrowLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Live Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 border border-[#E5E0D8] bg-[#F3F0EA] p-6 sm:p-7 space-y-5">
          <div className="pb-4 border-b border-[#E5E0D8]">
            <h2 className="font-display text-2xl font-bold text-[#1B3022]">ملخص الطلب</h2>
            <p className="text-[12px] text-[#5A564E] mt-0.5">يتحدّث تلقائياً مع كل اختيار</p>
          </div>

          <dl className="space-y-4 text-[14px]">
            <div>
              <dt className="text-[12px] text-[#5A564E]">التخصص</dt>
              <dd className="font-medium text-[#1C1C1C] mt-0.5">{areaTitle}</dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#5A564E]">طريقة الاستشارة</dt>
              <dd className="font-medium text-[#1C1C1C] mt-0.5">{consultationMethod}</dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#5A564E]">الموعد المفضّل</dt>
              <dd className="font-medium text-[#1C1C1C] mt-0.5 tabular-nums">
                {preferredDay}
                <br />
                {preferredSlot}
              </dd>
            </div>
            {fullName.trim() && (
              <div>
                <dt className="text-[12px] text-[#5A564E]">مقدم الطلب</dt>
                <dd className="font-medium text-[#1C1C1C] mt-0.5">{fullName.trim()}</dd>
              </div>
            )}
          </dl>

          <div className="pt-4 border-t border-[#E5E0D8] text-[12px] text-[#5A564E] leading-relaxed">
            التأكيد النهائي للموعد يتم عبر واتساب خلال ساعات العمل الرسمية ({siteConfig.hours.summary}).
          </div>
        </aside>
      </div>
    </div>
  );
}
