import React from "react";

function Button({ handleButtonClick, title }) {

  return (
    <button
      onClick={handleButtonClick}
      className="cursor-pointer flex justify-center items-center w-full bg-black text-white text-sm font-medium py-4 px-12 rounded-[62px] hover:bg-black/90 active:scale-[0.99] transition-all"
    >
      {title}
    </button>
  );
}

export default Button;
