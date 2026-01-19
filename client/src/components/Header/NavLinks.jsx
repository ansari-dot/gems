export const NavLinks = () => {
  return (
    <div className="relative items-center caret-transparent flex justify-center">
      <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_0px_8px_0px] caret-transparent h-12 w-[286px] border border-neutral-200 rounded-xl border-solid">
        <img
          src="https://c.animaapp.com/mgxlktfvbyn9qm/assets/icon-2.svg"
          alt="Icon"
          className="caret-transparent h-12 w-[284px]"
        />
      </div>
      <div className="absolute bg-white caret-transparent h-12 opacity-60 w-[286px] rounded-xl left-0 top-0"></div>
    </div>
  );
};
