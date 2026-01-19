import { HeroSection } from "../components/HeroSection";
import { TrendingSection } from "../components/TrendingSection";
import { ProductShowcase } from "../components/ProductShowcase";
import { CTASection } from "../components/CTASection";
import { TestimonialsSection } from "../components/TestimonialsSection";

export const Home = () => {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#0b0d10] to-black text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)] blur-3xl" />
        <div className="absolute -bottom-60 -right-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12),transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col">
        <section className="w-full">
          <HeroSection />
        </section>

        <section className="w-full py-16 sm:py-20 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
            <div className="rounded-3xl border border-zinc-800/40 bg-[#0f1317]/60 backdrop-blur-md shadow-2xl">
              <TrendingSection />
            </div>

            <div className="rounded-3xl border border-zinc-800/40 bg-[#0f1317]/60 backdrop-blur-md shadow-2xl">
              <ProductShowcase />
            </div>

            <div className="rounded-3xl border border-zinc-800/40 bg-[#0f1317]/60 backdrop-blur-md shadow-2xl">
              <TestimonialsSection />
            </div>

            
          </div>
        </section>
      </div>
    </div>
  );
};
