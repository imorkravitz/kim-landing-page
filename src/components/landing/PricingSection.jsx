import React, { useEffect, useRef, useState } from 'react';
import img_6a474e22f_Untitleddesign7 from '../../assets/remote/6a474e22f_Untitleddesign7.avif';
import img_8fa64f760_1 from '../../assets/remote/8fa64f760_1.avif';
import img_df0c9358a_2 from '../../assets/remote/df0c9358a_2.avif';
import { Check, ArrowLeft } from 'lucide-react';
import { trackCTA } from '@/lib/analytics';


const WHATSAPP_NUMBER = "972549655597"; // Replace with business number

const getWhatsAppLink = (plan) => {
  const message =
    `היי, הגעתי מהאתר של קים ואני מתעניינת ` +
    `בתוכנית ${plan.name} ל-${plan.months} חודשים. ` +
    `אשמח לשמוע פרטים על הליווי.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};


const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);


/**
 * Makes the description blocks share a height.
 *
 * The plans have descriptions of different lengths, so "מה מקבלים?" started at
 * a different y in each card and the three feature lists never lined up.
 * Flex could not solve it: growing the description fills each card's own
 * leftover space, which differs per card, so it made the mismatch worse.
 *
 * This measures the natural height of each description and applies the tallest
 * to all of them, which is the one thing CSS cannot express here without
 * subgrid. Re-measured on resize and when fonts finish loading, since both
 * change the wrap. Below md the cards stack and each is free again.
 */
function useEqualHeights(count) {
  const refs = React.useRef([]);
  React.useEffect(() => {
    const apply = () => {
      const els = refs.current.filter(Boolean);
      if (!els.length) return;
      els.forEach((el) => { el.style.minHeight = ''; });
      if (window.innerWidth < 768) return;          // stacked: let them be
      const tallest = Math.max(...els.map((el) => el.offsetHeight));
      els.forEach((el) => { el.style.minHeight = `${tallest}px`; });
    };
    apply();
    const ro = new ResizeObserver(apply);
    refs.current.filter(Boolean).forEach((el) => ro.observe(el));
    window.addEventListener('resize', apply);
    if (document.fonts?.ready) document.fonts.ready.then(apply);
    return () => { ro.disconnect(); window.removeEventListener('resize', apply); };
  }, [count]);
  return refs;
}

export default function PricingSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Copy matches the 2027 plans menu (public/plans.html). Change both together.
  // No prices here on purpose: they live only on /plans.
  const community = 'קהילת הוואטסאפ עם כל הדיאטניות';
  const plans = [
    {
      name: 'בייסיק',
      slug: 'basic',
      months: '3',
      promise: 'שגרת תזונה שנבנית סביב החיים שלך.',
      description: 'תוכנית קצרה וממוקדת, למי שרוצה להתחיל מסודר. כבר בפגישה הראשונה מגדירים מטרות, בונים תוכנית אישית וגמישה ויוצאים לדרך עם ליווי מקצועי וצמוד.',
      features: [
        '3 פגישות אישיות עם תזונאית אונליין, אחת בכל חודש',
        'תוכנית תזונה מותאמת אישית',
        'מעקב וליווי אישי יומיומי בוואטסאפ',
        '2 ערכות קיט במתנה, לבחירתך',
        community
      ],
      bgColor: 'bg-[var(--surface-card)]'
    },
    {
      name: 'גולד',
      slug: 'gold',
      months: '6',
      promise: 'לא רק להתחיל שינוי. להפוך אותו לחלק מהחיים.',
      description: 'תהליך מעמיק, למי שרוצה ללמוד לנהל את התזונה שלה בכל זמן ובכל סיטואציה. מפגישה לפגישה מדייקים את התוכנית, מציבים מטרות ובונים הרגלים שמתאימים לשגרה שלך גם לטווח הארוך.',
      features: [
        '6 פגישות אישיות עם תזונאית אונליין, אחת בכל חודש',
        'תוכנית תזונה מותאמת אישית',
        'מעקב וליווי אישי יומיומי בוואטסאפ',
        '2 ערכות קיט במתנה, לבחירתך',
        community
      ],
      bgColor: 'bg-[var(--surface-sunken)]',
      isPopular: true
    },
    {
      name: 'פרימיום קים',
      slug: 'premium_kim',
      months: '3',
      promise: 'קים עצמה, איתך לאורך כל התהליך.',
      description: 'התוכנית האישית ביותר שלנו. קים בונה איתך את התוכנית, מדייקת אותה לאורך הדרך, נפגשת איתך אישית ומלווה אותך בוואטסאפ ביום־יום. מקומות מוגבלים, לפי הזמינות של קים.',
      features: [
        '3 פגישות אישיות עם קים, אחת בחודש',
        'תוכנית תזונה מותאמת אישית',
        'מעקב וליווי אישי יומיומי עם קים בוואטסאפ',
        community
      ],
      bgColor: 'bg-[var(--surface-highlight)]'
    },
    {
      name: 'זוגות',
      slug: 'couples',
      months: '3',
      promise: 'משנים את התזונה ביחד, לא כל אחד לבד.',
      description: 'לזוגות שרוצים להיכנס לתהליך יחד. תוכנית תזונה שמותאמת למטרות, להעדפות ולשגרה שלכם, ודיאטנית שמלווה אתכם יום־יום.',
      features: [
        '2 פגישות אישיות עם דיאטנית מהצוות',
        'פגישה אישית עם קים',
        'תוכנית תזונה מותאמת אישית',
        'ליווי יומיומי של הדיאטנית לאורך כל 3 החודשים',
        community
      ],
      bgColor: 'bg-[var(--surface-card)]'
    }
  ];
  const descRefs = useEqualHeights(plans.length);

  return (
    <section 
      ref={sectionRef}
      className="section-lg relative overflow-hidden bg-[var(--bg-tertiary)]"
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&display=swap');
          .font-handwriting {
            font-family: 'Amatic SC', cursive;
          }
        `}
      </style>
      
      {/* Background Texture/Image */}
      <div className="absolute inset-0 pointer-events-none bg-cover bg-center"
           style={{ backgroundImage: isVisible ? `url(${img_6a474e22f_Untitleddesign7})` : 'none' }}>
      </div>

      {/* Bottom Left Decoration - Beet */}
      <div className="absolute bottom-0 left-0 w-[36rem] h-[48rem] md:w-[54rem] md:h-[72rem] pointer-events-none z-0 opacity-90"
           style={{
             backgroundImage: isVisible ? `url(${img_8fa64f760_1})` : 'none',
             backgroundRepeat: 'no-repeat',
             backgroundPosition: 'bottom left',
             backgroundSize: 'contain'
           }}>
      </div>

      {/* Top Right Decoration - Flower */}
      <div className="absolute top-0 right-0 w-[18rem] h-[24rem] md:w-[27rem] md:h-[36rem] pointer-events-none z-0 opacity-90"
           style={{
             backgroundImage: isVisible ? `url(${img_df0c9358a_2})` : 'none',
             backgroundRepeat: 'no-repeat',
             backgroundPosition: 'top right',
             backgroundSize: 'contain'
           }}>
      </div>

      
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">

        {/* This section had no <h2> at all: a 320px-tall logo stood where the
            heading belonged, so the document went from the page H1 straight to
            the plan names as H3, and screen-reader and search-engine users had
            no way to know what the section was. The logo is decorative, so it
            keeps its place as a brand mark at a sane size and hands the
            heading role to real text. Saves ~230px of mobile scroll. */}
          <div className="text-center mb-12 md:mb-16" dir="rtl">

            {/* Eyebrow - Small heading */}
            <p className="text-xs md:text-sm font-bold tracking-[0.18em] text-[#817547] mb-4">
              הליווי שלך, בדרך שלך
            </p>

            {/* Main heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#202937] mb-5 leading-tight">
              בואי נמצא את הליווי שמתאים לך
            </h2>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-[#202937] max-w-3xl mx-auto leading-relaxed">
              לכל אחת יש מטרה, שגרה וקצב משלה. בואי למצוא את התהליך שיתאים לך,
              עם ליווי אישי,<br></br> כלים פרקטיים ומעטפת מקצועית לאורך הדרך.
            </p>

          </div>

          
          <div className="mx-auto mt-6 grid w-full max-w-[1380px] grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-6 xl:gap-5 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              /* The missing space before ${} concatenated the two classes into
                 "hover:shadow-2xlz-10", so the featured card silently lost both
                 its hover shadow and its stacking order. */
              className={`relative rounded-[2rem] overflow-visible
                shadow-xl flex flex-col
                transition-[transform,box-shadow,opacity]
                duration-300 ease-out
                md:hover:-translate-y-[6px]
                md:hover:shadow-[0_22px_42px_rgba(45,43,23,0.16)]
                motion-reduce:transition-none
                ${
                  plan.isPopular
                    ? 'z-10 ring-2 ring-[var(--border-brand)]'
                    : ''
                }
                ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
                {plan.isPopular && (
                <div
                className="absolute top-0 left-1/2 -translate-x-1/2
                -translate-y-1/2 z-30 flex items-center
                justify-center whitespace-nowrap"
                >
                {/* Right line */}
                <span className="w-8 md:w-12 h-px bg-[#817547]" />

                {/* Badge */}
                <span
                  className="bg-[#817547] text-white
                  text-xs md:text-sm font-bold
                  px-5 py-2 rounded-full shadow-md"
                >
                  מסלול מומלץ
                </span>

                {/* Left line */}
                <span className="w-8 md:w-12 h-px bg-[#817547]" />
                </div>
                )}
              {/* Card Content */}
              <div className={`p-6 h-full flex flex-col rounded-[2rem] ${plan.bgColor} text-gray-800 relative`}>
                
                {/* Header */}
                <div className="text-center mb-4 relative">
                  {/* Pen font from the plans menu. 16vw keeps "פרימיום קים" on one line down to 320px. */}
                  <h3 className="mt-3 text-[min(64px,16vw)] md:text-[60px] xl:text-[50px] leading-[1.15] whitespace-nowrap [word-spacing:-0.12em] font-normal font-['Kim_Pen',cursive] text-[var(--brand-dark)]">
                    {plan.name}
                  </h3>
                  
                  <div className="flex flex-col items-center justify-center mt-4">
                    {/* Commitment length is the single fact people most need in
                        order to compare these plans, so it is promoted to primary
                        ink rather than the gray-600 it used to whisper in (4.28:1
                        on the featured card — under AA as well as under-weighted). */}
                    <p className="text-[var(--text-primary)] text-xl xl:text-lg font-bold">
                      {plan.months} חודשים
                    </p>
                  </div>
                </div>

                {/* Separator */}
                <div className="w-full h-px bg-[var(--brand-surface)]/20 mb-4"></div>

                {/* Description */}
                <div className="mb-5" ref={(el) => { descRefs.current[index] = el; }}>
                  <p className="text-right text-lg font-bold leading-snug mb-2 text-[var(--text-primary)]" style={{ textWrap: 'balance' }}>
                    {plan.promise}
                  </p>
                  <p className="text-right text-gray-700 leading-relaxed font-medium text-base">
                    {plan.description}
                  </p>
                </div>

                {/* Separator */}
                <div className="w-full h-px bg-[var(--brand-surface)]/20 mb-4"></div>

                {/* Features */}
                <div>
                  <h4 className="text-[34px] leading-tight font-normal font-['Kim_Pen_Text',cursive] text-[var(--brand-dark)] mb-2 text-right">
                    מה מקבלים?
                  </h4>
                  <ul className="space-y-2 text-right">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-base text-gray-700">
                        <Check
                          size={18}
                          strokeWidth={4}
                          className="benefit-check"
                          aria-hidden="true"
                        />
                        <span className="flex-1">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              <div className="mt-auto pt-6 flex flex-col gap-2">
                <a
                  href="/plans"
                  onClick={() => trackCTA(`program_details_${plan.slug}`, 'pricing')}
                  className="group w-full min-h-[48px] inline-flex items-center justify-center gap-2
                  px-5 rounded-full text-lg font-bold text-white
                  bg-[var(--brand-surface)] hover:bg-[var(--brand-dark)] transition-colors duration-200"
                  aria-label={`לפרטי התוכניות, מתוך ${plan.name}`}
                >
                  <span>לפרטי התוכניות</span>
                  <ArrowLeft
                    size={20}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </a>
                <a
                  href={getWhatsAppLink(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCTA(`program_whatsapp_${plan.slug}`, 'pricing')}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2
                  px-5 rounded-full text-base font-bold text-[var(--text-primary)]
                  hover:bg-[var(--brand-tint)] transition-colors duration-200"
                  aria-label={`בואי נדבר על המסלול, שיחה בווצאפ על תוכנית ${plan.name}`}
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>בואי נדבר על המסלול</span>
                </a>
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}