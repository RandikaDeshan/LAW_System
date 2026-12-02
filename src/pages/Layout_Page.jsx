import React from "react";
import Sidebar from "../components/Sidebar";

const Layout_Page = () => {
  return (
    <div className=" w-full h-full flex">
      <div className="fixed">
        <Sidebar />
      </div>
    </div>
  );
};

export default Layout_Page;
