export const About = () => {
  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-white text-5xl md:text-6xl italic font-semibold font-nunito mb-6">
            About Karakoram Gems
          </h1>
          <p className="text-stone-300 text-xl font-medium max-w-3xl mx-auto">
            Connecting the world to the treasures of the Karakoram Mountains
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8">
            <h2 className="text-white text-3xl italic font-semibold font-nunito mb-4">
              Our Story
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-4">
              Founded in the heart of Pakistan, Karakoram Gems was born from a passion to share the natural beauty of our region's precious stones with the world. For generations, local miners have extracted these treasures from the rugged Karakoram Mountains.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              We bridge the gap between these skilled artisans and global buyers, ensuring fair trade, transparency, and authenticity in every transaction.
            </p>
          </div>

          <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8">
            <h2 className="text-white text-3xl italic font-semibold font-nunito mb-4">
              Our Mission
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-4">
              To provide ethically sourced, authentic gemstones while supporting local mining communities and preserving traditional extraction methods.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              Every stone tells a story of the mountains, the miners, and the rich geological heritage of the Karakoram region.
            </p>
          </div>
        </div>

        <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-12 mb-20">
          <h2 className="text-white text-4xl italic font-semibold font-nunito mb-8 text-center">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#0d0d12] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💎</span>
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Authentic</h3>
              <p className="text-neutral-400">100% genuine gemstones with certificates</p>
            </div>
            <div className="text-center">
              <div className="bg-[#0d0d12] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🤝</span>
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Fair Trade</h3>
              <p className="text-neutral-400">Supporting local mining communities</p>
            </div>
            <div className="text-center">
              <div className="bg-[#0d0d12] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🌍</span>
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Global Reach</h3>
              <p className="text-neutral-400">Shipping worldwide with care</p>
            </div>
          </div>
        </div>

        <div className="relative h-96 rounded-lg overflow-hidden">
          <img
            src="https://c.animaapp.com/mgxlktfvbyn9qm/assets/Gzv0eVkPZuqJnzRCvyVpCh.webp"
            alt="Karakoram Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] to-transparent flex items-end">
            <div className="p-8">
              <h3 className="text-white text-3xl italic font-semibold font-nunito mb-2">
                The Karakoram Mountains
              </h3>
              <p className="text-stone-300 text-lg">
                Home to some of the world's most precious gemstones
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
