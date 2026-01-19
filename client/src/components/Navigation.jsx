import { NavMenu } from "./NavMenu";

export const Navigation = () => {
  return (
    <div className="absolute text-base caret-transparent block h-4 transform-none w-[351.062px] font-times_new_roman md:text-sm md:translate-x-[978.9px] md:translate-y-[27px] md:font-sans_serif">
      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
        <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
            <div className="absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:font-sans_serif">
              <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                <NavMenu />
                <div className="absolute text-base caret-transparent block h-4 pointer-events-auto transform-none w-[70.4219px] font-times_new_roman md:text-sm md:translate-x-[155.6px] md:font-sans_serif">
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div className="text-stone-300 caret-transparent block leading-4 max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]">
                      Products
                    </div>
                  </div>
                </div>
                <div className="absolute text-base caret-transparent block h-4 pointer-events-auto transform-none w-[47.9062px] font-times_new_roman md:text-sm md:translate-x-[77.7px] md:font-sans_serif">
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div className="text-stone-300 caret-transparent block leading-4 max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]">
                      About
                    </div>
                  </div>
                </div>
                <div className="absolute text-base caret-transparent block h-4 pointer-events-auto transform-none w-[47.7188px] font-times_new_roman md:text-sm md:font-sans_serif">
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div className="text-stone-300 caret-transparent block leading-4 max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]">
                      Home
                    </div>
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
