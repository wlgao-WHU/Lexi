import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="联系我们" className="bg-ink text-pearl">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1fr_1.2fr_0.8fr] lg:px-8">
        <div>
          <img src="/assets/lexi-logo-transparent.png" alt="Lexi Jewelry" className="h-12 w-auto object-contain brightness-110" />
          <p className="mt-6 max-w-sm text-sm leading-7 text-pearl/68">以珍珠光泽，诠释东方优雅与现代高级感。</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <a href="tel:400-LEXI-888" className="footer-link">
            <Phone size={17} /> 400-LEXI-888
          </a>
          <a href="mailto:contact@lexijewelry.com" className="footer-link">
            <Mail size={17} /> contact@lexijewelry.com
          </a>
          <a href="#home" className="footer-link">
            <MessageCircle size={17} /> 在线咨询
          </a>
          <a href="#home" className="footer-link">
            <Instagram size={17} /> Lexi Social
          </a>
        </div>
        <div className="lg:text-right">
          <p className="font-display text-3xl italic text-champagne">Lexi Jewelry</p>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-pearl/45">Pearl light, modern grace</p>
        </div>
      </div>
    </footer>
  );
}
