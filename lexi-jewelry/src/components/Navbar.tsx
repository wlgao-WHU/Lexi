import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  "关于乐熹",
  "珍珠系列",
  "培育钻系列",
  "莫桑系列",
  "模特大片",
  "品牌服务",
  "联系我们",
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-pearl/86 backdrop-blur-xl shadow-line">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Lexi Jewelry 首页">
          <img src="/assets/lexi-logo-transparent.png" alt="Lexi Jewelry" className="h-10 w-auto object-contain" />
        </a>
        <div className="hidden items-center gap-7 text-sm tracking-[0.08em] text-espresso/72 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="nav-link">
              {item}
            </a>
          ))}
        </div>
        <button
          type="button"
          className="icon-button lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "关闭导航" : "打开导航"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-gold/10 bg-pearl px-5 py-5 lg:hidden">
          <div className="grid gap-4 text-sm text-espresso/80">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} onClick={() => setOpen(false)} className="py-1">
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
