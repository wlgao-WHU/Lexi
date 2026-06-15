import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <img src="/assets/model-classic-akoya.png" alt="模特佩戴 Akoya 珍珠项链" className="h-full w-full object-cover object-[62%_top]" />
        <div className="absolute inset-0 bg-gradient-to-r from-pearl via-pearl/86 to-pearl/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-pearl via-transparent to-pearl/20" />
      </div>
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-9 flex items-center gap-4">
            <img src="/assets/lexi-logo.png" alt="Lexi Jewelry" className="h-14 w-auto object-contain sm:h-16" />
            <span className="h-px w-16 bg-gold/45" />
          </div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/50 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold">
            <Sparkles size={14} />
            Pearl. Moissanite. Cultured Diamond.
          </p>
          <h1 className="font-display text-5xl leading-[0.95] text-ink sm:text-7xl lg:text-8xl">
            乐熹珠宝
            <span className="mt-3 block text-4xl italic text-gold sm:text-6xl lg:text-7xl">Lexi Jewelry</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-espresso/72">
            以珍珠光泽，诠释东方优雅与现代高级感。精选珍珠、莫桑石与人工培育钻，呈现温柔而克制的轻奢珠宝美学。
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#珍珠系列" className="primary-button">
              探索系列 <ArrowRight size={18} />
            </a>
            <a href="#lookbook" className="secondary-button">
              查看模特大片 <Sparkles size={18} />
            </a>
          </div>
        </div>
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}
