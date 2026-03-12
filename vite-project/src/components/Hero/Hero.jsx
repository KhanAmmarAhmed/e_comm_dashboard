import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Buttons";

export default function Hero() {
  return (
    <section className="pt-16 md:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between min-h-screen py-8 lg:py-0">
        {/* Text Content - First on all screens */}
        <div className="w-full lg:w-1/2 px-0 lg:px-5 py-2 lg:py-8 text-center lg:text-left">
          <span className="bg-blue-100 text-sm sm:text-base md:text-lg text-blue-500 rounded-full px-3 sm:px-4 py-1 sm:py-2 inline-block mb-3 sm:mb-4">
            Export Best Quality...
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mt-4 sm:mt-6 leading-tight sm:leading-snug lg:leading-[1.2]">
            Tasty Organic{" "}
            <span className="text-blue-500 block sm:inline">Fruits</span> &{" "}
            <span className="text-blue-500">Vegetables</span>{" "}
            <span className="block">In Your City</span>
          </h1>

          <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base md:text-lg max-w-full lg:max-w-lg mx-auto lg:mx-0">
            Bred for a high quality content of beneficial substances. Our
            products are all fresh and healthy.
          </p>

          <div className="mt-4 sm:mt-6 md:mt-8">
            <Button content="Shop Now" />
          </div>
        </div>

        {/* Image Content - Second on all screens */}
        <div className="w-full lg:w-1/2 flex-1 mt-8 lg:mt-0">
          <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
            <img
              src={Grocery}
              alt="Hero image"
              className="w-full h-auto max-h-[250px] sm:max-h-[300px] md:max-h-[500px] lg:max-h-[400px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
