import React from 'react';
import { trackCTA } from '@/lib/analytics';
import { Instagram, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";

const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function CTASection() {
  return (
    /* data-closing-cta: StickyCTA hides itself once this is on screen, so the
       visitor never sees the same button twice at once. */
    <section data-closing-cta className="section-lg bg-[var(--brand-surface)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-white mb-6">
            מוכנה להתחיל לנהל את התזונה שלך?
          </h2>
          {/* De-emphasis here comes from size and weight, not opacity.
              White at 70–80% over the brand olive measures 2.8–3.2:1, well
              under AA; full white on --brand-surface measures 4.63:1. */}
          <p className="text-xl text-white mb-4">
            "זה לא דיאטה, זו דרך חיים נעימה ובריאה"
          </p>
          <p className="text-base font-light text-white mb-10">
            צרי קשר עכשיו ונתחיל יחד
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="https://wa.chatfuel.com/kimgafson"
              onClick={() => trackCTA('whatsapp_consult', 'closing_cta')} target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg" 
                className="bg-white text-[var(--brand-ink)] px-8 py-6 text-lg rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:bg-gray-50 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.15)] hover:-translate-y-[2px] active:translate-y-[1px] active:shadow-none transition-all duration-200"
              >
                <WhatsAppIcon className="w-6 h-6 ml-2" />
                לקביעת ייעוץ התאמה חינם
              </Button>
            </a>
            <a href="https://wa.link/r2etxn"
              onClick={() => trackCTA('whatsapp_support', 'closing_cta')} target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg" 
                className="bg-transparent border-2 border-white text-white px-8 py-6 text-lg rounded-full shadow-none hover:bg-white hover:text-[var(--brand-ink)] hover:shadow-[0_10px_15px_-3px_rgba(255,255,255,0.2)] hover:-translate-y-[2px] active:translate-y-[1px] active:shadow-none transition-all duration-200"
              >
                <WhatsAppIcon className="w-6 h-6 ml-2" />
                שירות לקוחות
              </Button>
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-8 justify-center text-white">
            <a 
              href="https://www.instagram.com/kimgafson/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram className="w-6 h-6" />
              <span>kimgafson</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}