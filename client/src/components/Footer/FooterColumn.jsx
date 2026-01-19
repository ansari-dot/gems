export const FooterColumn = (props) => {
  return (
    <div
      className={`absolute text-base caret-transparent block h-[147px] w-[301.729px] font-times_new_roman md:text-sm md:font-sans_serif ${props.containerVariant || ""}`}
    >
      <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
        <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
          <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
            <div className="absolute text-base caret-transparent block h-0 w-0 inset-0 font-times_new_roman md:text-sm md:h-[147px] md:w-[302px] md:font-sans_serif">
              <div className="absolute text-base caret-transparent block h-full w-full font-times_new_roman md:text-sm md:font-sans_serif">
                {props.items.map((item, index) => (
                  <div key={index} className={item.className}>
                    <div className="text-base items-start caret-transparent flex h-full justify-start w-full font-times_new_roman md:text-sm md:font-sans_serif">
                      <div
                        className={
                          index === props.items.length - 1
                            ? "text-zinc-400 text-[15px] font-semibold caret-transparent block leading-[15px] max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]"
                            : "text-zinc-400 caret-transparent block leading-4 max-h-full max-w-full min-h-0 min-w-px break-words text-left font-poppins md:min-h-[auto]"
                        }
                      >
                        {item.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
