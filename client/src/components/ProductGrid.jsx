import { ProductCard } from "./ProductCard";

export const ProductGrid = () => {
  return (
    <div className="absolute text-base caret-transparent block h-[510.998px] transform-none w-[1264px] font-times_new_roman md:text-sm md:translate-y-[201.5px] md:font-sans_serif">
      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
        <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
            <div className="absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:font-sans_serif">
              <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                <ProductCard
                  variant="transform-none md:translate-x-[861.7px]"
                  buttonText="Buy Today"
                  imageUrl="https://c.animaapp.com/mgxlktfvbyn9qm/assets/G4QAIwjBuqUJU2u6xbM3LC.webp"
                />
                <ProductCard
                  variant="transform-none md:translate-x-[430.4px]"
                  buttonText="Shop Now"
                  imageUrl="https://c.animaapp.com/mgxlktfvbyn9qm/assets/FJUAtifQQeCHyCHlskUPqz.webp"
                />
                <ProductCard
                  variant="transform-none md:translate-x-[98.7px]"
                  buttonText="Explore Now"
                  imageUrl="https://c.animaapp.com/mgxlktfvbyn9qm/assets/FlRFXchyNwYIMV4aGkNhq4.webp"
                  imageAlt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
