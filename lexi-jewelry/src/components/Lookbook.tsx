export function Lookbook() {
  return (
    <section id="模特大片" className="section-shell pt-4">
      <div className="section-heading">
        <p className="eyebrow">Lexi Lookbook</p>
        <h2>同一位模特，不同珍珠姿态。</h2>
        <p className="max-w-2xl text-base leading-8 text-espresso/65">
          以品牌模特呈现经典圆珠、巴洛克珍珠与叠戴珍珠，表情和 pose 区分开，让页面更接近真实商业大片。
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
        <article className="luxe-card overflow-hidden">
          <img src="/assets/model-baroque-pearl.png" alt="模特侧身佩戴巴洛克珍珠项链" className="h-[680px] w-full object-cover object-top" />
        </article>
        <div className="grid gap-5">
          <article className="luxe-card overflow-hidden">
            <img src="/assets/model-south-sea-golden-pearl.png" alt="模特佩戴海水南洋金珠全珠项链、金珠耳钉与金珠戒指" className="h-[330px] w-full object-cover object-top" />
          </article>
          <article className="luxe-card overflow-hidden">
            <img src="/assets/model-moissanite-tennis.png" alt="模特佩戴莫桑钻网球项链、手链与莫桑石戒指" className="h-[330px] w-full object-cover object-top" />
          </article>
        </div>
      </div>
    </section>
  );
}
