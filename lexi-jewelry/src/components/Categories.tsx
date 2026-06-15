import { Diamond, Gem, MoonStar, Sparkle } from "lucide-react";

const categories = [
  { id: "珍珠系列", title: "珍珠系列", text: "淡水珍珠、海水珍珠、全珠项链与套链", icon: MoonStar },
  { id: "莫桑系列", title: "莫桑石配饰", text: "戒指、耳钉与日常轻奢搭配", icon: Gem },
  { id: "培育钻系列", title: "人工培育钻", text: "现代工艺与可持续高级珠宝", icon: Diamond },
  { id: "设计款", title: "设计款珠宝", text: "东方线条、柔和光泽与精致比例", icon: Sparkle },
];

export function Categories() {
  return (
    <section className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Collections</p>
        <h2>精选珠宝系列</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ id, title, text, icon: Icon }) => (
          <article key={title} id={id} className="luxe-card group scroll-mt-28 p-6">
            <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-white">
              <Icon size={20} />
            </div>
            <h3 className="font-display text-3xl text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-espresso/65">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
