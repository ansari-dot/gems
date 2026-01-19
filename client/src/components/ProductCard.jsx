export const ProductCard = (props) => {
  return (
    <div
      className={`absolute text-base caret-transparent block h-[510.998px] w-[402.331px] font-times_new_roman md:text-sm md:font-sans_serif ${props.variant}`}
    >
      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
        <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
            <div className="absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:h-[511px] md:w-[402px] md:font-sans_serif">
              <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                <div
                  className={`absolute text-base caret-transparent block h-[55px] transform-none font-times_new_roman md:text-sm md:translate-y-[456px] md:font-sans_serif ${props.variant === "transform-none md:translate-x-[861.7px]" ? "w-[188.469px] md:translate-x-[106.9px]" : props.variant === "transform-none md:translate-x-[430.4px]" ? "w-[182.828px] md:translate-x-[109.8px]" : "w-[204.844px] md:translate-x-[98.7px]"}`}
                >
                  <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                    <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                        <div
                          className={`absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:h-[55px] md:font-sans_serif ${props.variant === "transform-none md:translate-x-[861.7px]" ? "md:w-[188px]" : props.variant === "transform-none md:translate-x-[430.4px]" ? "md:w-[183px]" : "md:w-[205px]"}`}
                        >
                          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                            <div
                              className={`absolute text-base bg-[linear-gradient(rgb(13,12,17)_0%,rgb(13,12,17)_100%)] caret-transparent block h-[55px] pointer-events-auto transform-none rounded-[56px] font-times_new_roman md:text-sm md:translate-x-2.5 md:font-sans_serif ${props.variant === "transform-none md:translate-x-[861.7px]" ? "w-[168.469px]" : props.variant === "transform-none md:translate-x-[430.4px]" ? "w-[162.828px]" : "w-[184.844px]"}`}
                            >
                              <div className="absolute text-base box-border caret-transparent block h-full w-full border border-neutral-400 rounded-[56px] border-solid font-times_new_roman md:text-sm md:font-sans_serif"></div>
                              <div className="absolute text-base caret-transparent block h-full w-full rounded-[56px] font-times_new_roman md:text-sm md:font-sans_serif">
                                <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                                  <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                                    <div
                                      className={`absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:h-[55px] md:font-sans_serif ${props.variant === "transform-none md:translate-x-[861.7px]" ? "md:w-[168px]" : props.variant === "transform-none md:translate-x-[430.4px]" ? "md:w-[163px]" : "md:w-[185px]"}`}
                                    >
                                      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                                        <div
                                          className={`absolute text-base caret-transparent block h-6 transform-none font-times_new_roman md:text-sm md:translate-x-[31px] md:translate-y-[15.5px] md:font-sans_serif ${props.variant === "transform-none md:translate-x-[861.7px]" ? "w-[106.469px]" : props.variant === "transform-none md:translate-x-[430.4px]" ? "w-[100.828px]" : "w-[122.844px]"}`}
                                        >
                                          <div className="text-base items-start caret-transparent flex h-full justify-center w-full font-times_new_roman md:text-sm md:font-sans_serif">
                                            <div className="text-neutral-400 text-xl font-semibold caret-transparent block leading-6 max-h-full max-w-full min-h-0 min-w-px break-words text-center font-poppins md:min-h-[auto]">
                                              {props.buttonText}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute text-base caret-transparent block h-[425.998px] w-[402.331px] font-times_new_roman md:text-sm md:font-sans_serif">
              <div className="text-base items-center caret-transparent flex h-full justify-center w-full overflow-hidden font-times_new_roman md:text-sm md:font-sans_serif">
                <img
                  src={props.imageUrl}
                  className="text-base caret-transparent h-full min-h-0 min-w-0 object-cover w-full font-times_new_roman md:text-sm md:min-h-[auto] md:min-w-[auto] md:font-sans_serif"
                  alt={props.imageAlt || ""}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
