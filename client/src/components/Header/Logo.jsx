export const Logo = () => {
  return (
    <div className="relative caret-transparent basis-[0%] grow">
      <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_0px_8px_0px] caret-transparent h-12 w-[444px] border border-neutral-200 rounded-xl border-solid">
        <img
          src="https://c.animaapp.com/mgxlktfvbyn9qm/assets/icon-1.svg"
          alt="Icon"
          className="caret-transparent h-12 w-[444px]"
        />
      </div>
      <div className="absolute bg-white caret-transparent h-12 opacity-60 w-[444px] rounded-xl left-0 top-0"></div>
    </div>
  );
};
