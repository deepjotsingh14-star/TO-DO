import React from "react";

const Hero = ({ openCreate }) => {
 
  return (
    <div className="h-full w-full">

    <div className=" animate-load bg-black/20 h-full  w-full     flex items-center justify-center lg:rounded-3xl  inset-0 relative z-10">
      <div >
        <div 
          className="flex lg:flex-row flex-col"
        onClick={openCreate} >
                     <h1  className="font-[popbold] lg:text-[20vw] m-0 text-[60vw]    leading-none    cursor-pointer">
        TO 
      </h1>
      <h1 className="font-[popbold] lg:text-[20vw]  text-[60vw]   leading-none inset-0  ">DO</h1>
        </div>
   
      {/* <button onClick={openCreate} className="bg-black text-white p-3 text-2xl w-[30%]">
        CREATE TASK
      </button> */}
      </div>
    </div>

    </div>
  );
};

export default Hero;

