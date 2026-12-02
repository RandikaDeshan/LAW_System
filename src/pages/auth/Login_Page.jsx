import React, { useState } from "react";
import Logo from "../../assets/newlogo.png";
import { IoMdEye, IoMdEyeOff, IoMdPerson } from "react-icons/io";

const Login_Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className=" w-full min-h-screen flex justify-between">
      <div className=" px-10 w-1/2 min-h-screen h-full bg-blue-950 flex flex-col space-y-5 items-center justify-center">
        <img src={Logo} alt="" className=" w-100 h-full object-cover" />
        <p className=" text-white font-bold text-4xl font-serif italic">
          Shop Management System
        </p>
      </div>
      <div className=" w-1/2 h-full p-10">
        <div className=" p-3 bg-red-100 rounded-full inline-block text-red-500 text-xl">
          <IoMdPerson />
        </div>
        <p className=" mt-5 uppercase tracking-widest text-red-600 font-bold">
          Welcome Back
        </p>
        <p className=" font-bold text-3xl mt-3">Sign in to your workspace</p>
        <p className=" text-sm">
          Manage your shop, your team, and your next sale.
        </p>
        <form action="" className=" w-120 mt-10">
          <label htmlFor="username" className=" font-semibold">
            Username
          </label>
          <input
            type="text"
            name="username"
            placeholder="Enter your username"
            id="username"
            className=" w-full bg-red-50 py-2 px-5 rounded-lg border border-red-100 mt-3 mb-5 outline-red-200"
          />
          <label htmlFor="password" className=" font-semibold">
            Password
          </label>
          <div className=" relative mt-3">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Enter your password"
              className=" w-full bg-red-50 py-2 px-5 rounded-lg border border-red-100  outline-red-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className=" cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
            >
              {showPassword ? <IoMdEyeOff /> : <IoMdEye />}
            </button>
          </div>
          <button className=" w-full py-2 bg-red-600 mt-7 rounded-lg text-white font-bold">
            Sign in
          </button>
          <p className=" mt-5 text-sm text-gray-500 text-center">
            Lindara Autoworld · Your shop. Working smarter.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login_Page;
