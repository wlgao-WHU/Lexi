import { BadgeCheck, Gem, SearchCheck, Sparkles } from "lucide-react";

const values = [
  { title: "精选珍珠", text: "关注圆度、皮光、瑕疵与匹配度，保留每颗珍珠的自然光泽。", icon: Sparkles },
  { title: "轻奢设计", text: "用细腻线条和东方比例，让日常佩戴也拥有高级仪式感。", icon: Gem },
  { title: "真实光泽", text: "强调材质本身的温润表达，避免过度修饰与廉价反光。", icon: BadgeCheck },
  { title: "专业鉴定", text: "从品类、材质、工艺与搭配建议，为购买决策提供参考。", icon: SearchCheck },
];

export function About() {
  return (
    <section id="关于乐熹" className="border-y border-gold/10 bg-cream/55">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="eyebrow">Maison Lexi</p>
          <h2 className="mt-3 font-display text-5xl leading-tight text-ink sm:text-6xl">
            温柔光泽，承载现代东方美学。
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-espresso/70">
            乐熹珠宝以珍珠为核心语言，延展至莫桑石与人工培育钻饰品。我们相信高级感来自真实材质、克制比例与恰到好处的光。
          </p>
        </div>
        <div id="品牌服务" className="grid scroll-mt-28 gap-4 sm:grid-cols-2">
          {values.map(({ title, text, icon: Icon }) => (
            <div key={title} className="rounded-lg border border-white/70 bg-white/55 p-6 shadow-luxe backdrop-blur">
              <Icon className="text-gold" size={22} />
              <h3 className="mt-5 text-lg font-medium text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-espresso/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
