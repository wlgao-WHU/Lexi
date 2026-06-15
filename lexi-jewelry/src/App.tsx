import { About } from "./components/About";
import { Categories } from "./components/Categories";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Lookbook } from "./components/Lookbook";
import { Navbar } from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-pearl text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Lookbook />
        <About />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
}
