import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { HiAdjustments } from "react-icons/hi";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaCheck } from "react-icons/fa6";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

import { getCategories } from "@/shared/services/api/product.api";
import Button from "@/shared/components/Button";
import { IoMdClose } from "react-icons/io";


function Filters({ isOpen, close }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [categoryItem, setCategoryItem] = useState([]);
  const [priceRange, setPriceRange] = useState([
    Number(searchParams.get("minPrice")) || 0,
    Number(searchParams.get("maxPrice")) || 250,
  ]);

  const minPrice = 0;
  const maxPrice = 250;

  const getCategoryList = async () => {
    try {
      const categoryList = await getCategories();
      setCategoryItem(categoryList.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCategoryList();
  }, []);

  const handleCategoryChange = (categorySlug) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("category", categorySlug);
    newParams.set("page", "1");
    setSearchParams(newParams);
  };

  const handleApplyFilters = () => {
    const newParams = new URLSearchParams(searchParams);

    newParams.set("minPrice", priceRange[0]);
    newParams.set("maxPrice", priceRange[1]);

    newParams.set("page", "1");
    setSearchParams(newParams);
  };

  const handleChange = (value) => {
    setPriceRange(value);
  };

  ////////
  const [colors, setColor] = useState([
    { name: "green", class: "bg-[#00C12B]" },
    { name: "red", class: "bg-[#F50606]" },
    { name: "yellow", class: "bg-[#F5DD06]" },
    { name: "orange", class: "bg-[#F57906]" },
    { name: "cyan", class: "bg-[#06CAF5]" },
    { name: "blue", class: "bg-[#063AF5]" },
    { name: "purple", class: "bg-[#7D06F5]" },
    { name: "pink", class: "bg-[#F506A4]" },
    { name: "white", class: "bg-white" },
    { name: "black", class: "bg-black" },
  ]);

  const [selectedColor, setSelectedColor] = useState([]);

  //////////

  const [sizes, setSizes] = useState([
    "XX-Small",
    "X-Small",
    "Small",
    "Medium",
    "Large",
    "X-Large",
    "XX-Large",
    "3X-Large",
    "4X-Large",
  ]);
  const [selectedSize, setSelectedSize] = useState([]);

  //////////

  const [dressStyles, setDressStyles] = useState([
    "Casual",
    "Formal",
    "Party",
    "Gym",
  ]);

  return (
    <>
      <div
        className={`
          fixed top-0 bottom-0 right-0 z-50 w-full max-w-[340px] bg-white shadow-2xl p-6 
          transition-transform duration-300 ease-in-out transform overflow-y-auto
          ${isOpen ? "translate-x-0" : "translate-x-full"}
          lg:static lg:z-0 lg:w-full lg:max-w-none 
          lg:translate-x-0 lg:shadow-none lg:p-5 
          lg:rounded-2xl lg:border lg:border-black/10
        `}
      >
        <div className=" ">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xl">Filters</h3>
            <button
              onClick={close}
              className="p-1 text-gray-500 hover:text-black cursor-pointer lg:hidden "
            >
              <IoMdClose className="w-7 h-7" />
            </button>

            <span className="text-black/40 lg:block hidden">
              <HiAdjustments className="w-6 h-6" />
            </span>
          </div>
          <div className="py-4 my-4 lg:py-6 lg:mt-6 border-t border-black/10">
            <div
              className="flex flex-col items-start gap-5 max-h-60 overflow-y-auto pr-2 
  "
            >
              {categoryItem.map((item) => {
                const isCurrent = searchParams.get("category") === item.slug;
                return (
                  <button
                    className={`cursor-pointer flex items-center w-full font-normal text-base transition-colors ${isCurrent ? "text-black font-bold" : "text-black/60 hover:text-black"}`}
                    key={item.slug}
                    onClick={() => handleCategoryChange(item.slug)}
                  >
                    <span className="truncate">{item.name}</span>
                    <MdKeyboardArrowRight className="ml-auto text-xl" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="py-4 lg:py-6 border-t border-black/10">
            <details className="group flex flex-col" open>
              <summary className="cursor-pointer flex items-center w-full text-black font-bold text-xl">
                <span>Price</span>
                <MdKeyboardArrowDown className="ml-auto transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <div className="lg:mt-6 mt-4">
                <div className="px-2 mb-4">
                  <Slider
                    range
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange}
                    onChange={handleChange}
                    trackStyle={[
                      {
                        backgroundColor: "#000000",
                        height: "6px",
                        borderRadius: "20px",
                      },
                    ]}
                    handleStyle={[
                      {
                        backgroundColor: "#000000",
                        borderColor: "#000000",
                        width: "18px",
                        height: "18px",
                        marginTop: "-6px",
                        opacity: 1,
                        boxShadow: "none",
                        cursor: "pointer",
                      },
                      {
                        backgroundColor: "#000000",
                        borderColor: "#000000",
                        width: "18px",
                        height: "18px",
                        marginTop: "-6px",
                        opacity: 1,
                        boxShadow: "none",
                        cursor: "pointer",
                      },
                    ]}
                    railStyle={{
                      backgroundColor: "#F0F0F0",
                      height: "6px",
                      borderRadius: "20px",
                    }}
                  />
                </div>

                <div className="flex justify-between items-center text-sm font-medium text-gray-900 mt-2">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </details>
          </div>

          <div className="py-4 lg:py-6 border-t border-black/10">
            <details className="group flex flex-col" open>
              <summary className="cursor-pointer flex items-center w-full text-black font-bold text-xl">
                <span>Colors</span>
                <MdKeyboardArrowDown className="ml-auto transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <div className="lg:mt-6 mt-4">
                <div className="grid grid-cols-5 gap-3 mt-4">
                  {colors.map((color, index) => {
                    const isActive = selectedColor === color.name;
                    return (
                      <button
                        key={index}
                        className={`w-[37px] h-[37px] rounded-full border-2 border-black/20 flex items-center justify-center transition-transform active:scale-95 ${color.class}`}
                        onClick={() => setSelectedColor(color.name)}
                      >
                        {isActive && (
                          <FaCheck
                            className={
                              color.name !== "white"
                                ? "text-white"
                                : "text-black/70"
                            }
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </details>
          </div>

          <div className="py-4 lg:py-6 border-t border-black/10">
            <details className="group flex flex-col" open>
              <summary className="cursor-pointer flex items-center w-full text-black font-bold text-xl">
                <span>Size</span>
                <MdKeyboardArrowDown className="ml-auto transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <div className="lg:mt-6 mt-4">
                <div className="flex flex-wrap gap-2 mt-4">
                  {sizes.map((size) => {
                    const isActive = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`cursor-pointer px-5 py-2.5 rounded-[62px] text-sm font-normal transition-colors ${
                          isActive
                            ? "bg-black text-white font-medium"
                            : "bg-[#f0f0f0] text-black/60 hover:bg-black/5"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </details>
          </div>

          <div className="lg:mb-0 mb-3 py-4 lg:py-6 border-t border-black/10">
            <details className="group flex flex-col" open>
              <summary className="cursor-pointer flex items-center w-full text-black font-bold text-xl">
                <span>Dress Style</span>
                <MdKeyboardArrowDown className="ml-auto transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <div className="lg:mt-6 mt-4">
                <div className="flex flex-col items-start gap-5">
                  {dressStyles.map((item) => {
                    return (
                      <button
                        className="cursor-pointer flex items-center w-full text-black/60 hover:text-black font-normal text-base"
                        key={item}
                      >
                        {item}
                        <MdKeyboardArrowRight className="ml-auto text-xl" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </details>
          </div>

          <Button title="Apply Filter" handleButtonClick={handleApplyFilters} />
        </div>
      </div>
    </>
  );
}

export default Filters;
