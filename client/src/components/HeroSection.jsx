import React from 'react';
export const HeroSection = () => {
  return (
    <div className="relative bg-black">
      <div className="absolute inset-0">
        <img
          className="object-cover w-full h-full opacity-30"
          src="https://cdn.rareblocks.xyz/collection/bakerstreet/images/hero/3/background.png"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>
      </div>

      <div className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-40">
        <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="text-left text-white">
              <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide ring-1 ring-white/15">
                New Collection
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Timeless Elegance, Crafted To Perfection
              </h1>
              <p className="mt-5 max-w-xl text-white/70">
                Discover rare gems and exquisite designs that define luxury. Explore our latest pieces and experience craftsmanship that stands the test of time.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#products" className="inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-medium text-black shadow hover:bg-white/90">
                  Shop Now
                </a>
                <a href="#learn" className="inline-flex items-center rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10">
                  Learn More
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-3xl bg-white/5 blur-2xl" />
              <div className="relative mx-auto aspect-square w-full max-w-2xl rounded-full bg-black/40 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.55)] ring-2 ring-white/20 lg:ml-auto md:max-w-xl sm:max-w-lg">
                <div className="sketchfab-embed-wrapper h-full w-full overflow-hidden rounded-full">
                  <div className="relative h-full w-full rounded-full" style={{pointerEvents: 'none'}}>
                    <iframe
                      title="Oversized t-shirt"
                      frameBorder="0"
                      allowFullScreen
                      allow="autoplay; fullscreen; xr-spatial-tracking"
                      xr-spatial-tracking="true"
                      execution-while-out-of-viewport="true"
                      execution-while-not-rendered="true"
                      web-share="true"
                      src="https://sketchfab.com/models/3b6e78d6a1a74370a6e5af6f312d38f7/embed?autostart=1&autospin=1&preload=1&ui_infos=0&ui_hint=0&ui_controls=0&ui_vr=0&ui_ar=0&transparent=1&dnt=1&spin=1&speed=0.5&ui_watermark=0&ui_inspector=0&ui_settings=0&ui_fullscreen=0&ui_annotations=0&ui_help=0"
                      className="h-full w-full rounded-full"
                      style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', userSelect: 'none', WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none'}}
                    >
                    </iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
