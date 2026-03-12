import React from "react";

export default function Buttons(props) {
  return (
    <div>
      <button
        className="
    px-8 py-3
    rounded-lg
    text-lg
    bg-linear-to-b from-blue-400 via-blue-500 to-blue-600
    text-white hover:scale-105 hover:to-blue-600 transition-all duration-300 cursor-pointer
  "
      >
        {props.content}
      </button>
    </div>
  );
}
