import React from "react";
import Logo from "../../assets/newlogo.png";

const Login_Page = () => {
  return (
    <div className=" w-full min-h-screen flex justify-between">
      <div className=" px-10 w-1/2 min-h-screen h-full bg-blue-950 flex flex-col space-y-5 items-center justify-center">
        <img src={Logo} alt="" className=" w-100 h-full object-cover" />
        <p className=" text-white font-bold text-4xl font-serif italic">
          Shop Management System
        </p>
      </div>
      <div className=" w-1/2 h-full p-10"></div>
    </div>
  );
};

export default Login_Page;
