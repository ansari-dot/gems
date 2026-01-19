import { SidebarMenu } from "./components/SidebarMenu";

export const Sidebar = () => {
  return (
    <div className="caret-transparent flex basis-[0%] grow justify-between">
      <div className="caret-transparent w-60 m-4">
        <SidebarMenu variant="variant1" />
      </div>
      <div className="caret-transparent"></div>
      <div className="caret-transparent w-60 m-4">
        <SidebarMenu variant="variant2" />
      </div>
    </div>
  );
};
