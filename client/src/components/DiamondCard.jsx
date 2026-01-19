export const DiamondCard = (props) => {
  return (
    <div
      className={`absolute text-base caret-transparent block transform-none font-times_new_roman md:text-sm md:translate-y-[156px] md:font-sans_serif ${props.variant}`}
    >
      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
        <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
            <div
              className={`absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:font-sans_serif ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "md:h-56 md:w-[274px]" : "md:h-[215px] md:w-[323px]"}`}
            >
              <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                <div
                  className={`absolute text-base caret-transparent block pointer-events-auto transform-none font-times_new_roman md:text-sm md:font-sans_serif ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "h-[101.531px] w-[273.999px] md:translate-y-[122.8px]" : "h-[61.875px] w-[264.013px] md:translate-y-[152.8px]"}`}
                >
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div
                      className={`caret-transparent block max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto] ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "text-stone-300 text-lg font-medium leading-[33.84px]" : "text-neutral-400 text-[17px] leading-[30.94px]"}`}
                    >
                      {props.heading1}
                    </div>
                  </div>
                </div>
                <div
                  className={`absolute text-base caret-transparent block pointer-events-auto transform-none font-times_new_roman md:text-sm md:font-sans_serif ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "h-[51.5938px] w-[273.999px] md:translate-y-[54.2px]" : "h-[19.2031px] w-[323.031px] md:translate-y-[123.6px]"}`}
                >
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div
                      className={`caret-transparent block max-h-full max-w-full min-h-0 min-w-px break-words text-left md:min-h-[auto] ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "text-gray-50 text-[43px] italic font-semibold leading-[51.6px] font-nunito" : "text-neutral-200 leading-[19.2px] font-poppins"}`}
                    >
                      {props.heading2}
                    </div>
                  </div>
                </div>
                <div
                  className={`absolute text-base caret-transparent block pointer-events-auto font-times_new_roman md:text-sm md:font-sans_serif ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "h-[19.2031px] w-[273.999px]" : "h-[50.4062px] transform-none w-[323.031px] md:translate-y-[54.2px]"}`}
                >
                  <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div
                      className={`caret-transparent block max-h-full max-w-full min-h-0 min-w-px break-words text-left md:min-h-[auto] ${props.variant === "h-[224.328px] w-[273.999px] md:translate-x-[485px]" ? "text-zinc-300 leading-[19.2px] font-poppins" : "text-white text-[42px] italic font-semibold leading-[50.4px] font-nunito"}`}
                    >
                      {props.heading3}
                    </div>
                  </div>
                </div>
                {props.heading4 && (
                  <div className="absolute text-base caret-transparent block h-[19.2031px] pointer-events-auto w-[323.031px] font-times_new_roman md:text-sm md:font-sans_serif">
                    <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                      <div className="text-zinc-400 caret-transparent block leading-[19.2px] max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]">
                        {props.heading4}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
