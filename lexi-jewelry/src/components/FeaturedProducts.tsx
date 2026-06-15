import { ArrowUpRight } from "lucide-react";

const products = [
  { name: "Akoya 海水珍珠套链", type: "Classic Round Pearl Set", price: "¥3,980 起", image: "/assets/model-classic-akoya.png", position: "center top" },
  { name: "巴洛克珍珠项链", type: "Baroque Pearl Necklace", price: "¥1,280 起", image: "/assets/model-baroque-pearl.png", position: "center top" },
  { name: "淡水珍珠叠戴套组", type: "Layered Freshwater Pearls", price: "¥1,680 起", image: "/assets/model-layered-pearl.png", position: "center top" },
  { name: "淡水全珠项链", type: "Freshwater Pearl Strand", price: "¥980 起", image: "/assets/lexi-hero-jewelry.png", position: "70% 48%" },
  { name: "莫桑石戒指", type: "Moissanite Ring", price: "¥1,580 起", image: "/assets/lexi-hero-jewelry.png", position: "84% 54%" },
  { name: "培育钻吊坠", type: "Cultured Diamond Pendant", price: "¥2,680 起", image: "/assets/lexi-hero-jewelry.png", position: "74% 66%" },
];

export function FeaturedProducts() {
  return (
    <section className="section-shell pt-4">
      <div className="section-heading">
        <p className="eyebrow">Selected Pieces</p>
        <h2>精选产品展示</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article key={product.name} className="luxe-card overflow-hidden">
            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
                style={{ objectPosition: product.position }}
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium text-ink">{product.name}</h3>
                  <p className="mt-1 font-display text-xl italic text-gold">{product.type}</p>
                </div>
                <button type="button" className="icon-button shrink-0" aria-label={`查看${product.name}`}>
                  <ArrowUpRight size={18} />
                </button>
              </div>
              <p className="mt-5 text-sm tracking-[0.18em] text-espresso/55">{product.price}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
