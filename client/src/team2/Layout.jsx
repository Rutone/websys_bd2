import { Outlet } from "react-router-dom";
import SideMenu from "./SideMenu";

const Layout = () => {
  return (
    <div className="min-h-[calc(100vh-120px)] w-full rounded-[30px] bg-[#eef6ff] p-4 md:flex md:gap-2">
      <SideMenu />
      <main className="min-w-0 flex-1 p-0 md:p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
