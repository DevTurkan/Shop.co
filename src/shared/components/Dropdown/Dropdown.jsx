import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaCheck } from "react-icons/fa6";

function Dropdown({ selectItems, text }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const currentSort = searchParams.get("sortBy") || selectItems[0]?.value;

  const currentLabel =
    selectItems.find((item) => item.value === currentSort)?.label ||
    selectItems[0]?.label;

  const changeSort = (sortType) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sortBy", sortType);
    newParams.set("page", "1");

    setSearchParams(newParams);
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 cursor-pointer text-base font-medium text-black"
      >
        <div>
          {text && (
            <span className="text-gray-500 text-base me-2 font-normal">
              {text}
            </span>
          )}
          <span className="font-medium text-base">{currentLabel}</span>
        </div>
        <MdKeyboardArrowDown
          className={`text-xl transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white p-2 shadow-lg border border-black/5 z-50">
          <div className="flex flex-col gap-1">
            {selectItems.map((item) => (
              <button
                key={item.value}
                onClick={() => changeSort(item.value)}
                className={`flex items-center justify-between w-full text-left px-4 py-2 text-sm rounded-lg cursor-pointer ${
                  currentSort === item.value
                    ? "bg-[#f0f0f0] font-bold"
                    : "hover:bg-gray-100"
                }`}
              >
                <span>{item.label}</span>
                {currentSort === item.value && (
                  <span>
                    <FaCheck />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
