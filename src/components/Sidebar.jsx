import React from "react";
import Logo from "../assets/newlogo.png";
import { LuLayoutDashboard } from "react-icons/lu";
import { IoCarSport, IoCartOutline } from "react-icons/io5";
import { FiBox } from "react-icons/fi";
import { RiBillLine, RiHome9Line } from "react-icons/ri";
import { LiaTruckSolid } from "react-icons/lia";
import { RxPeople } from "react-icons/rx";

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 flex h-screen w-61.75 flex-col bg-blue-900">
      <div className="shrink-0 border-b border-blue-600 p-5">
        <img src={Logo} alt="Logo" className="w-full object-cover" />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <LuLayoutDashboard />
            <p>Dashboard</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <IoCartOutline />
            <p>Point of Sale</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <FiBox />
            <p>Products & Spare Parts</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <IoCarSport />
            <p>Vehicle Management</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <RiHome9Line />
            <p>Inventory / Stock</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <RiBillLine />
            <p>Purchases</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <LiaTruckSolid />
            <p>Suppliers</p>
          </div>
        </div>
        <div className=" cursor-pointer  py-1  flex space-x-2 items-center group">
          <div className=" w-px h-3 group-hover:bg-blue-500"></div>
          <div className=" flex space-x-2 items-center text-sm group-hover:bg-blue-300 w-full px-2 py-1 rounded-sm font-semibold text-blue-200 group-hover:text-black">
            <RxPeople />
            <p>Customers</p>
          </div>
        </div>
      </div>
      <div className="shrink-0  p-5">
        <div className=" w-full p-3 border border-blue-600 rounded-lg">
          <p className=" text-white font-bold">Shamika Lindara</p>
          <p className=" text-gray-400 text-xs">Owner</p>
          <div className=" mt-2 px-3 py-2 flex items-center justify-center bg-red-500 text-white font-bold rounded-lg">
            Sign Out
          </div>
        </div>
        <p className=" mt-3 text-gray-400 text-xs">Lindara Autoworld</p>
      </div>
    </div>
  );
};

export default Sidebar;
