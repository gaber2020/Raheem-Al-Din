import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';

interface QuoteFormState {
  fullName: string;
  phone: string;
  clientType: 'individual' | 'company';
  areaTitle: string;
  serviceNeeded: string;
  hasDocuments: 'yes' | 'partial' | 'no';
  summary: string;
  consent: boolean;
}

export function ConsultationsPage() {
  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    phone: '',
    clientType: 'individual',
    areaTitle: siteConfig.practiceAreas[0].title,
    serviceNeeded: 'تمثيل قضائي ومرافعة',
    hasDocuments: 'yes',
    summary: '',
    consent: false,
  });
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = form.fullName.trim();
    const cleanPhone = form.phone.replace(/\s+/g, '');

    if (cleanName.length < 3) {
      setError('يرجى إدخال الاسم الكامل (3 أحرف على الأقل).');
      return;
    }
    if (!/^(05\d{8}|\+?9665\d{8})$/.test(cleanPhone)) {
      setError('يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX).');
      return;
    }
    if (form.summary.trim().length < 15) {
      setError('يرجى كتابة ملخص موجز للحالة أو نطاق العمل المطلوب (15 حرفاً على الأقل).');
      return;
    }
    if (!form.consent) {
      setError('يرجى الموافقة على إقرار السرية والتواصل قبل إرسال طلب التسعير.');
      return;
    }

    const docLabel =
      form.hasDocuments === 'yes'
        ? 'نعم، المستندات جاهزة'
        : form.hasDocuments === 'partial'
        ? 'متوفرة جزئياً'
        : 'لا توجد مستندات حالياً';

    const message = [
      'طلب تسعير حسب دراسة الملف — مجموعة رحيم الدين للمحاماة',
      `الاسم: ${cleanName}`,
      `الجوال: ${cleanPhone}`,
      `صفة العميل: ${form.clientType === 'company' ? 'منشأة / شركة' : 'فرد'}`,
      `التخصص: ${form.areaTitle}`,
      `نوع الخدمة: ${form.serviceNeeded}`,
      `توفر المستندات: ${docLabel}`,
      `ملخص الطلب: ${form.summary.trim()}`,
    ].join('\n');

    setSubmittedUrl(buildWhatsAppUrl(message));
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Page Header */}
      <header className="pb-12 border-b border-[#E5E0D8] space-y-4">
        <p className="text-[13px] font-medium text-[#9A6B4C]">الاستشارات والتسعير</p>
        <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022] leading-[1.25] max-w-3xl">
          خيارات استشارة مرنة وتسعير شفاف بعد دراسة الملف
        </h1>
        <p className="text-[16px] text-[#5A564E] max-w-2xl leading-[1.85]">
          لا نعتمد تسعيراً موحّداً غير دقيق، لأن كل قضية أو عقد يختلف في طبيعته وحجم مستنداته. نقدّم لك عرض أتعاب واضحاً ومكتوباً بعد الاطلاع المبدئي على تفاصيل ملفك.
        </p>
      </header>

      {/* Consultation Options Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E5E0D8] border-b border-[#E5E0D8]">
        {siteConfig.consultationOptions.map((option, idx) => (
          <Reveal key={option.id} delayMs={idx * 70}>
            <div className="py-10 lg:py-12 lg:px-8 first:lg:pr-0 last:lg:pl-0 flex flex-col justify-between h-full gap-8">
              <div className="space-y-4">
                <p className="text-[13px] text-[#9A6B4C] font-semibold tabular-nums">
                  {option.index} · {option.format}
                </p>
                <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#1B3022]">
                  {option.title}
                </h2>
                <p className="text-[14px] text-[#5A564E] leading-relaxed">
                  <strong className="text-[#1C1C1C] font-medium">مناسب لـ: </strong>
                  {option.idealFor}
                </p>

                <ul className="space-y-2.5 pt-3 text-[14px] text-[#1C1C1C]">
                  {option.details.map((detail) => (
                    <li key={detail} className="leading-relaxed">
                      — {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E5E0D8] space-y-3">
                <p className="text-[12px] text-[#5A564E] leading-relaxed">
                  {option.durationNote} · {option.feeNote}
                </p>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1B3022] hover:text-[#9A6B4C] transition-colors"
                >
                  <span>الانتقال إلى حجز موعد</span>
                  <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Custom Fee Quote Request Form */}
      <section className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <p className="text-[13px] font-medium text-[#9A6B4C]">طلب تسعير مخصص</p>
          <h2 className="editorial-headline text-3xl sm:text-4xl font-bold text-[#1B3022] leading-[1.3]">
            اطلب تقدير الأتعاب حسب دراسة الملف
          </h2>
          <p className="text-[15px] text-[#5A564E] leading-[1.85]">
            بما أن الأتعاب غير معلنة بشكل ثابت وتخضع لتفاصيل كل ملف، يمكنك إرسال معطيات طلبك الأساسية عبر هذا النموذج، وسيُجهَّز لك ملخص منظم للتحويل الفوري إلى واتساب المكتب.
          </p>
          <div className="border-t border-[#E5E0D8] pt-5 space-y-2 text-[13px] text-[#5A564E]">
            <p className="font-medium text-[#1C1C1C]">سرية المعلومات مضمونة</p>
            <p>
              لا يُخزَّن هذا النموذج على أي خادم خارجي، بل يُحوَّل مباشرة عبر جهازك إلى واتساب المجموعة الرسمي ({siteConfig.contact.primaryPhoneDisplay}).
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 border border-[#E5E0D8] bg-[#FAF9F6] p-6 sm:p-10">
          {submittedUrl ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3 text-[#1B3022]">
                <CheckCircle2 className="w-6 h-6 stroke-[1.5] shrink-0 mt-0.5 text-[#9A6B4C]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold">
                    تم تجهيز ملخص طلب التسعير بنجاح
                  </h3>
                  <p className="text-[14px] text-[#5A564E] leading-relaxed">
                    اضغط الزر أدناه لفتح محادثة واتساب الرسمية وإرسال تفاصيل الطلب مباشرة إلى فريق المكتب.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors"
                >
                  <span>إرسال الطلب عبر واتساب</span>
                  <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedUrl('')}
                  className="px-5 py-3.5 text-[14px] font-medium text-[#5A564E] border border-[#E5E0D8] hover:border-[#1B3022] hover:text-[#1B3022] transition-colors cursor-pointer"
                >
                  تعديل البيانات
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="quote-name" className="block text-[13px] font-medium text-[#1C1C1C]">
                    الاسم الكامل
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="مثال: عبد الله السلمي"
                    className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-phone" className="block text-[13px] font-medium text-[#1C1C1C]">
                    رقم الجوال
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="05XXXXXXXX"
                    className="w-full px-4 py-3 text-[14px] text-right bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <span className="block text-[13px] font-medium text-[#1C1C1C]">صفة مقدم الطلب</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: 'individual', label: 'فرد' },
                      { value: 'company', label: 'منشأة / شركة' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, clientType: opt.value as 'individual' | 'company' })
                        }
                        className={`py-2.5 text-[13px] font-medium border transition-colors cursor-pointer ${
                          form.clientType === opt.value
                            ? 'bg-[#1B3022] text-[#FAF9F6] border-[#1B3022]'
                            : 'bg-transparent text-[#5A564E] border-[#E5E0D8] hover:border-[#1B3022]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-area" className="block text-[13px] font-medium text-[#1C1C1C]">
                    التخصص القانوني
                  </label>
                  <select
                    id="quote-area"
                    value={form.areaTitle}
                    onChange={(e) => setForm({ ...form, areaTitle: e.target.value })}
                    className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors"
                  >
                    {siteConfig.practiceAreas.map((area) => (
                      <option key={area.slug} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="quote-service" className="block text-[13px] font-medium text-[#1C1C1C]">
                    نوع الخدمة المطلوبة
                  </label>
                  <select
                    id="quote-service"
                    value={form.serviceNeeded}
                    onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })}
                    className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors"
                  >
                    <option value="تمثيل قضائي ومرافعة">تمثيل قضائي ومرافعة</option>
                    <option value="صياغة أو مراجعة عقد">صياغة أو مراجعة عقد</option>
                    <option value="رأي قانوني مكتوب">رأي قانوني مكتوب</option>
                    <option value="تفاوض وتسوية ودية">تفاوض وتسوية ودية</option>
                    <option value="إجراءات تنفيذ أو استئناف">إجراءات تنفيذ أو استئناف</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-docs" className="block text-[13px] font-medium text-[#1C1C1C]">
                    هل المستندات متوفرة؟
                  </label>
                  <select
                    id="quote-docs"
                    value={form.hasDocuments}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        hasDocuments: e.target.value as 'yes' | 'partial' | 'no',
                      })
                    }
                    className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors"
                  >
                    <option value="yes">نعم، المستندات جاهزة</option>
                    <option value="partial">متوفرة جزئياً</option>
                    <option value="no">لا توجد مستندات حالياً</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-summary" className="block text-[13px] font-medium text-[#1C1C1C]">
                  ملخص موجز للحالة (دون إرسال بيانات سرية للغاية)
                </label>
                <textarea
                  id="quote-summary"
                  rows={4}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="اذكر طبيعة النزاع أو العقد والمرحلة الحالية بإيجاز..."
                  className="w-full px-4 py-3 text-[14px] bg-[#FAF9F6] border border-[#E5E0D8] focus:border-[#1B3022] outline-none transition-colors resize-y"
                />
              </div>

              <label className="flex items-start gap-3 text-[13px] text-[#5A564E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-1 accent-[#1B3022] w-4 h-4 shrink-0"
                />
                <span className="leading-relaxed">
                  أقرّ بأن إرسال هذا الطلب لا يُنشئ وكالة شرعية، وأوافق على التواصل معي عبر واتساب لمراجعة نطاق العمل وفق{' '}
                  <Link to="/privacy" className="underline text-[#1B3022]">
                    سياسة الخصوصية
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p role="alert" className="text-[13px] text-[#8B2E1E] bg-[#F8ECE9] border border-[#E5C5BE] px-4 py-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium bg-[#1B3022] text-[#FAF9F6] hover:bg-[#132319] transition-colors cursor-pointer"
              >
                <span>تجهيز طلب التسعير وإرساله عبر واتساب</span>
                <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
