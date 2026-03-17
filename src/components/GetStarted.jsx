import React from "react";

function GetStarted() {
  return (
    <div className="container relative">
      <div className="bg-[#1c2230] text-white absolute left-[50%] translate-x-[-50%] -top-37.5 rounded-2xl element-center flex-col gap-5 p-10 w-[865px] min-h-[275px] max-w-full text-center">
        <h1 className="text-xl md:text-xxl font-semibold ">
          Get Early access today
        </h1>
        <p className="text-sm font-normal w-[620px] max-w-full mx-auto mb-8">
          It only takes a minute to sign up and our free starter tier is
          extremely generous. If you have any questions, our support team would
          be happy to help you.
        </p>
        <form className="w-full flex justify-between items-center flex-wrap md:px-[60px] gap-[30px]">
          <input
            type="email"
            placeholder="email@example.com"
            className="w-full bg-white text-black md:flex-1 h-[50px] rounded-[30px] pl-8 outline-none border-none"
          />

          <button
            type="submit"
            className="w-full md:w-50 h-14 bg-[#4c9eff] hover:bg-[#5d81ad] rounded-4xl text-white font-medium transition-all duration-300"
          >
            Get started for free
          </button>
        </form>
      </div>
    </div>
  );
}

export default GetStarted;
