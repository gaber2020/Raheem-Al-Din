import { Link } from 'react-router-dom';
import { ArrowUpLeft } from 'lucide-react';
import { IMAGES, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function TeamPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Editorial Intro */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#E5E0D8] items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-[13px] font-medium text-[#9A6B4C]">القيادة والفريق</p>
          <h1 className="editorial-headline text-4xl sm:text-5xl font-bold text-[#1B3022] leading-[1.25]">
            محامون ومستشارون بخبرة عملية ومنهج هادئ
          </h1>
          <p className="text-[16px] text-[#5A564E] max-w-2xl leading-[1.85]">
            يُدار عرض أعضاء الفريق من ملف الإعدادات المركزي؛ الخانات أدناه مهيّأة لاستقبال الأسماء المعتمدة، أرقام تراخيص المحاماة، المؤهلات العلمية، والنبذ المختصرة فور اعتمادها من إدارة المكتب.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-[#E5E0D8] bg-[#F3F0EA] aspect-[16/10] overflow-hidden">
            <SafeImage
              src={IMAGES.libraryVolumes}
              alt="أرشيف ومكتبة المراجع القانونية بمقر المجموعة"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-[12px] text-[#5A564E] mt-2.5">
            قراءة جماعية للوقائع ومراجعة نظامية متعددة الزوايا لكل ملف.
          </p>
        </div>
      </header>

      {/* Editorial Team Roster */}
      <section className="py-6 divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
        {siteConfig.teamMembers.map((member, idx) => (
          <Reveal key={member.id} delayMs={idx * 70}>
            <article className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Typographic Monogram Portrait Frame */}
              <div className="lg:col-span-3">
                <div className="border border-[#E5E0D8] bg-[#F3F0EA] p-6 aspect-[4/3] lg:aspect-[3/4] flex flex-col justify-between">
                  <span className="text-[12px] text-[#9A6B4C] font-semibold tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <p className="font-display text-2xl font-bold text-[#1B3022]">
                      {member.name}
                    </p>
                    <p className="text-[12px] text-[#5A564E]">
                      مساحة مخصصة للصورة الرسمية عند الاعتماد
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio & Credentials */}
              <div className="lg:col-span-9 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-[13px] text-[#9A6B4C] font-medium">
                    {member.role}
                  </p>
                  <h2 className="font-display text-3xl sm:text-[34px] font-bold text-[#1B3022]">
                    {member.name}
                  </h2>
                  <p className="text-[15px] text-[#1C1C1C] leading-[1.9] max-w-3xl">
                    {member.bio}
                  </p>
                </div>

                {/* Hairline Definition List */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#E5E0D8]">
                  <div className="space-y-1">
                    <dt className="text-[12px] text-[#5A564E]">الترخيص والقيد المهني</dt>
                    <dd className="text-[14px] font-medium text-[#1C1C1C]">
                      {member.licenseLabel}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-[12px] text-[#5A564E]">المؤهل العلمي</dt>
                    <dd className="text-[14px] font-medium text-[#1C1C1C]">
                      {member.qualification}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] text-[#5A564E]">
                    مجالات التركيز: {member.specialties.join(' · ')}
                  </p>
                  <span className="text-[12px] text-[#9A6B4C]">
                    حالة الملف: بانتظار اعتماد المكتب
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Quiet Footer Action */}
      <section className="pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="editorial-headline text-2xl sm:text-3xl font-bold text-[#1B3022]">
            هل ترغب في حجز جلسة مع الفريق المختص؟
          </h2>
          <p className="text-[14px] text-[#5A564E]">
            نوجّه كل طلب مباشرة إلى المحامي أو المستشار الأنسب لموضوعك.
          </p>
        </div>
        <Link
          to="/book"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#1B3022] hover:bg-[#132319] transition-colors shrink-0"
        >
          <span>احجز استشارة</span>
          <ArrowUpLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
